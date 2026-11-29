var e = require("../../@babel/runtime/helpers/defineProperty");
import plugin from '../../components/v2/plugins/index'

// 设置代办
import todo from '../../components/v2/plugins/todo'
import selectable from '../../components/v2/plugins/selectable'

plugin
    .use(todo)
    .use(selectable)

function getLocalDateParts(timestamp) {
    const date = new Date(timestamp)
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    return {
        year,
        month,
        date: day,
        text: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    }
}

function filterLessons(lessons, query) {
    const keyword = String(query || '').trim().toLowerCase()
    if (!keyword) {
        return lessons
    }
    return lessons.filter(item => [
        item.lessonname,
        item.classlevel,
        item.lessonno,
        item.lessonweek,
        item.lessontime,
        item.date
    ].some(value => value !== undefined && value !== null && String(value).toLowerCase().includes(keyword)))
}

function getLessonStarScore(item) {
    const total = item && item.total
    const score = Number(total)
    if (total !== undefined && total !== null && total !== '' && Number.isFinite(score)) return score
    return item && Number(item.complete) === 1 ? 100 : 0
}
function getLessonStarCount(item) {
    const y = Number(item && item.ycompnum)
    const f = Number(item && item.compnum)
    return y > 0 && f > 0 ? 3 : (y > 0 || f > 0 ? 2 : 0)
}

function mergeLessons(existing, incoming, replaceExisting) {
    const incomingByKey = new Map(incoming.map(item => [lessonKey(item), item]))
    const merged = replaceExisting ? existing.map(item => {
        const key = lessonKey(item)
        return incomingByKey.get(key) || item
    }) : existing.slice()
    const seen = new Set(merged.map(item => lessonKey(item)))
    return merged.concat(incoming.filter(item => {
        const key = lessonKey(item)
        if (seen.has(key)) return false
        seen.add(key)
        return true
    }))
}

function lessonKey(item) {
    return app.getLessonKey(item)
}

function applyLessonUpdates(items) {
    const result = items.map(item => {
        const update = app.getLessonState(lessonKey(item))
        if (!update) return item
        const next = Object.assign({}, item, update)
        next.starCount = update.starCount !== undefined ? update.starCount : getLessonStarCount(next)
        return next
    })
    return result
}

const app = getApp();
// app.globalData.token = 'admin'

Page({
    data: {
        navimgurl: "/static/header.jpg",
        getElListApi: "https://www.compass-kids.com/Vapp/Lesson/getEndLessonList",
        startExamAPI: "https://www.compass-kids.com/Vapp/Exam/startExamNew",
        setTimeAPI: 'https://www.compass-kids.com/setTime',
        sllist: [],
        ellist: [],
        allEllist: [],
        ellistflg: !1,
        loadflg: !1,
        isEmpty: !1,
        completed_green: "https://www.compass-kids.com/huiben/material/vapp/yinzhang-yiwancheng.png",
        completed_red: "https://www.compass-kids.com/huiben/material/vapp/yinzhang-yiwancheng-red.png",
        completed_yellow: "https://www.compass-kids.com/huiben/material/vapp/yinzhang-yiwancheng-yellow.png?v=1",
        completed_blue: "https://www.compass-kids.com/huiben/material/vapp/yinzhang-yiwancheng-blue.png?v=1",
        completed_lock: "/static/lock_red.png",
        completed_weiwancheng: "/static/comp_weiwancheng.png",
        completed_yiyuxi: "/static/comp_yiyuxi.png",
        completed_yiwancheng: "/static/comp_yiwancheng.png",
        displayitem: 0,
        displayyx: !0,
        displayfx: !0,
        today: undefined,
        searchString: "",
        showDksm: !1,
        resetFeatureAvailable: false,
        showDateSelector: !1,
        todos: null,
        showTimesetter: false,
        selecteddate: "",
        calendarConfig: {
            multi: !1,
            theme: "elegant",
            inverse: !0,
            highlightToday: false,
            takeoverTap: !1,
            preventSwipe: false,
            onlyShowCurrentMonth: !1,
            showHandlerOnWeekMode: !0
        },
        base: 'https://www.compass-kids.com',
        page: 1,
        admin: undefined,
        whickKidSelecter: false,
        name: undefined,
        scheduleDate: undefined,
        latestDate: undefined,
        earliestDate: NaN
    },
    onLoad: function () {
        this._unsubscribeLessonState = app.subscribeLessonState((key, state) => {
            const matches = item => lessonKey(item) === key || (state.lessonid !== undefined && String(item.lessonid) === String(state.lessonid))
            const index = this.data.allEllist.findIndex(matches)
            const visibleIndex = this.data.ellist.findIndex(matches)
            const startIndex = this.data.sllist.findIndex(matches)
            const next = index >= 0 ? Object.assign({}, this.data.allEllist[index], state) : null
            if (next) next.starCount = state.starCount !== undefined ? state.starCount : (this.data.allEllist[index].starCount !== undefined ? this.data.allEllist[index].starCount : getLessonStarCount(next))
            const nextData = {}
            if (index >= 0) nextData[`allEllist[${index}]`] = next
            if (visibleIndex >= 0) nextData[`ellist[${visibleIndex}]`] = next
            if (startIndex >= 0) {
                const nextStart = Object.assign({}, this.data.sllist[startIndex], state)
                nextStart.starCount = state.starCount !== undefined ? state.starCount : (this.data.sllist[startIndex].starCount !== undefined ? this.data.sllist[startIndex].starCount : getLessonStarCount(nextStart))
                nextData[`sllist[${startIndex}]`] = nextStart
            }
            if (Object.keys(nextData).length) this.setData(nextData)
        })
        this._loadGeneration = (this._loadGeneration || 0) + 1
        this._loadingLessons = false
        // debugger
        this.setData({
            page: 1,
            isEmpty: false,
            ellist: [],
            allEllist: [],
            searchString: "",
            admin: app.globalData.admin,
            earliestDate: NaN
        })
        this.setData({
            resetFeatureAvailable: app.globalData.envVersion !== 'release'
        })

    },
    onShow: function () {
        app.globalData.lessonListRefreshRequired = false
        this._loadGeneration = (this._loadGeneration || 0) + 1
        this._loadingLessons = false
        this.setData({
            page: 1,
            isEmpty: false,
            earliestDate: NaN
        })
        this.load()
        this.setData({
            issharePage: !app.globalData.token
        });
    },
    load() {
        if (this._loadingLessons) {
            return
        }
        this._loadingLessons = true
        const loadGeneration = this._loadGeneration
        // debugger
        var e = this,
            t = this.data.ellistflg,
            s = this.data.isEmpty,
            a = this.data.allEllist,
            n = app.globalData.token,
            o = this.data.selecteddate;
        // debugger
        const data = {
            token: app.globalData.token,
            searchString: this.data.searchString,
            selecteddate: o,
            limit: 1,
            page: this.data.page,
            name: this.data.name
        }
        for (const key of Object.keys(data)) {
            if (!data[key]) {
                delete data[key]
            }
        }
        // debugger
        wx.showLoading({
            title: "加载中……"
        })
        // debugger
        app.request({
            url: this.data.getElListApi,
            data,
            success(t) {
                if (loadGeneration !== e._loadGeneration) {
                    return
                }
                wx.hideLoading()
                wx.stopPullDownRefresh()
                // debugger
                if (200 == t.statusCode) {
                    // console.log(t.data.datalist);
                    var s = applyLessonUpdates(t.data.datalist);
                    let earliestDate = e.data.earliestDate
                    for (let index = 0; index < s.length; index++) {
                        const item = s[index];
                        // debugger
                        try {
                            const start_time = new Date(item.starttime * 1000)
                            const { year, month, date, text } = getLocalDateParts(item.starttime * 1000)
                            earliestDate = earliestDate < start_time ? earliestDate : start_time
                            item.date = text
                            if (new Date() < start_time) {
                                item.lock = true
                            }
                            const hasScore = item.total !== undefined && item.total !== null && item.total !== ""
                            const score = Number(item.total)
                            item.isCompleted = Number(item.ycompnum) > 0 && Number(item.compnum) > 0
                            item.starCount = getLessonStarCount(item)
                            // debugger
                            e.calendar.setTodos({
                                // 待办点标记设置
                                pos: 'bottom', // 待办点标记位置 ['top', 'bottom']
                                dotColor: 'purple', // 待办点标记颜色
                                circle: true, // 待办圆圈标记设置（如圆圈标记已签到日期），该设置与点标记设置互斥
                                showLabelAlways: true, // 点击时是否显示待办事项（圆点/文字），在 circle 为 true 及当日历配置 showLunar 为 true 时，此配置失效
                                dates: [{
                                    year,
                                    month,
                                    date,
                                    color: '#f40' // 单独定义代办颜色 (标记点、文字)
                                }]
                            })
                            e.calendar.enableDates([item.date])
                            console.log('set')
                        } catch (error) {}
                    }
                    a = mergeLessons(a, s, e.data.page === 1)
                    a = applyLessonUpdates(a)
                    e.setData({
                        allEllist: a,
                        ellist: filterLessons(a, e.data.searchString),
                        isEmpty: !s.length,
                        earliestDate
                    });
                    // debugger
                    const hasSearchResult = filterLessons(a, e.data.searchString).length > 0
                    if ((e.data.scheduleDate && e.data.earliestDate > e.data.scheduleDate) ||
                        (s.length > 0 && e.data.searchString && !hasSearchResult)) {
                        e.loadmore()
                    } else {
                        const { year, month } = getLocalDateParts(earliestDate.getTime())
                        // debugger
                        if (e.calendar && typeof e.calendar.jump === 'function') {
                            e.calendar.jump({
                                year,
                                month
                            })
                        } else {
                            e._pendingCalendarJump = { year, month }
                        }
                    }
                } else {
                    e.setData({
                        isEmpty: !0
                    });
                    // debugger
                    if (t.statusCode == 401) {
                        wx.navigateTo({
                            url: '/pages/login/login',
                            success() {
                                wx.showToast({
                                    title: t.data,
                                    icon: "error"
                                })
                            }
                        })
                    }
                }
            },
            fail() {
                if (loadGeneration === e._loadGeneration) {
                    wx.hideLoading()
                }
            },
            complete() {
                if (loadGeneration === e._loadGeneration) {
                    e._loadingLessons = false
                }
            }
        })
    },
    onUnload: function () {
        if (this._unsubscribeLessonState) this._unsubscribeLessonState()
    },
    loadmore() {
        if (this._loadingLessons) {
            return
        }
        const page = this.data.page + 1
        this.setData({
            page
        })
        this.load()
    },
    onReachBottom() {
        // debugger
        if (!this.data.isEmpty) {
            this.loadmore()
        }
    },
    pbactive: function (e) {
        // debugger
        var t = e.currentTarget.dataset.index,
            s = !0,
            a = !0;
        1 == e.currentTarget.dataset.ltype ? a = !1 : s = !1, this.setData({
            displayitem: t,
            displayyx: s,
            displayfx: a
        });
    },
    gotoCheckPoint: function (e) {
        // debugger
        if (!this.data.issharePage && (!e.currentTarget.dataset.lock || this.data.admin)) {
            wx.showLoading({
                title: "加载中……",
                mask: !0
            });
            var t = e.currentTarget.dataset.id,
                s = e.currentTarget.dataset.isprelesson;
            if (1 == s) var a = this.data.sllist;
            else a = this.data.ellist;
            wx.setStorageSync("lessoninfo", a[t]);
            var i = e.currentTarget.dataset.classtype,
                n = e.currentTarget.dataset.classlevel,
                o = e.currentTarget.dataset.lessonno,
                r = e.currentTarget.dataset.lessontype,
                l = e.currentTarget.dataset.starttime,
                d = e.currentTarget.dataset.classid,
                c = e.currentTarget.dataset.lessonid,
                g = e.currentTarget.dataset.cclassid,
                u = e.currentTarget.dataset.clessonid,
                h = e.currentTarget.dataset.precomplete,
                p = e.currentTarget.dataset.displayidx,
                w = e.currentTarget.dataset.version;
            wx.getStorageSync("zread_userid");
            // debugger
            app.request({
                url: "https://www.compass-kids.com/Vapp/Lesson/getLessonBook",
                data: {
                    classtype: i,
                    classlevel: n,
                    lessonno: o,
                    starttime: l,
                    classid: d,
                    version: w,
                    token: app.globalData.token
                },
                header: {
                    "content-type": "application/json",
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                method: "POST",
                success: function (e) {
                    // debugger
                    wx.hideLoading(), console.log(e.data);
                    var t = "/package/pages/checkpointlist/checkpointlist?classtype=" + i + "&classlevel=" + n + "&lessontype=" + r + "&lessonno=" + o + "&starttime=" + l + "&classid=" + d + "&lessonid=" + c + "&cclassid=" + g + "&clessonid=" + u + "&precomplete=" + h + "&isprelesson=" + s + "&version=" + w + "&displayidx=" + p;
                    wx.navigateTo({
                        url: t
                    });
                },
                fail: function () {
                    wx.hideLoading(), wx.showToast({
                        title: "网络开小差啦，请稍后再试哦",
                        icon: "none"
                    });
                }
            });
        } else {
            // debugger
            wx.showToast({
                title: '已锁定',
                icon: "error",
                duration: 300
            })
        }
    },
    set_time(e) {
        const { year, month, date } = getLocalDateParts(e.mark['data-starttime'] * 1000)
        this.setData({
            showTimesetter: true,
            showDateSelector: true
        })
        this.setData({
            todos: this.calendar.getTodos()
        })
        this.calendar.clearTodos()
        this.calendar.disableDates([])
        this.calendar.setTodos({
            // 待办点标记设置
            pos: 'bottom', // 待办点标记位置 ['top', 'bottom']
            dotColor: 'purple', // 待办点标记颜色
            circle: true, // 待办圆圈标记设置（如圆圈标记已签到日期），该设置与点标记设置互斥
            showLabelAlways: true, // 点击时是否显示待办事项（圆点/文字），在 circle 为 true 及当日历配置 showLunar 为 true 时，此配置失效
            dates: [{
                year,
                month,
                date,
                todoText: '待办',
                color: '#f40' // 单独定义代办颜色 (标记点、文字)
            }]
        })
        this.calendar.jump({
            year,
            month,
            date
        })
    },
    book() {
        wx.showToast({
            title: '建设中……',
            icon: 'error'
        })
    },
    onPullDownRefresh: function () {
        this._loadGeneration = (this._loadGeneration || 0) + 1
        this._loadingLessons = false
        this.setData({
            page: 1,
            ellist: [],
            allEllist: [],
            isEmpty: false
        })
        this.load()
        setTimeout(() => {
            wx.stopPullDownRefresh()
        }, 10 * 1000)
    },
    onShareAppMessage: function (e) {
        return {
            title: "我的闯关"
        };
    },
    searchInput: function (e) {
        this.setData({
            searchString: e.detail.value
        });
    },
    searchConfirm: function () {
        this._loadGeneration = (this._loadGeneration || 0) + 1
        this._loadingLessons = false
        this.setData({
            page: 1,
            ellist: [],
            allEllist: [],
            isEmpty: false
        })
        this.load()
    },
    checkKidLesson() {

    },
    gotoVirLesson: function (e) {},
    gotoExamLesson: function (e) {
        var t = e.currentTarget.dataset.examid,
            s = e.currentTarget.dataset.compflg,
            a = e.currentTarget.dataset.examday,
            i = e.currentTarget.dataset.lessonid,
            n = this.data.uid,
            o = this.data.startExamAPI;
        if (0 == s) app.request({
            url: o,
            method: "POST",
            data: {
                examid: t,
                token: n,
                token: app.globalData.token
            },
            header: {
                "content-type": "application/x-www-form-urlencoded"
            },
            success: function (e) {
                if (200 == e.statusCode) {
                    var s = e.data.exam_result_id,
                        a = e.data.partsList,
                        n = {
                            examid: t,
                            lessonid: i,
                            examresultid: s
                        };
                    return wx.setStorageSync("examInfo", n), wx.setStorageSync("exampartList", a), void wx.navigateTo({
                        url: "/pages/examlist/examlist?examid=" + t + "&examresultid=" + s
                    });
                }
                wx.showToast({
                    title: e.data.msg,
                    icon: "none",
                    duration: 2e3
                });
            }
        });
        else {
            var r = e.currentTarget.dataset.examresultid;
            wx.showLoading({
                title: "加载中……"
            }), app.request({
                url: "https://www.compass-kids.com/Vapp/Exam/checkReport",
                method: "POST",
                header: {
                    "content-type": "application/x-www-form-urlencoded"
                },
                data: {
                    examid: t,
                    token: n,
                    examday: a,
                    token: app.globalData.token
                },
                success: function (e) {
                    if (wx.hideLoading(), 200 != e.statusCode) wx.showModal({
                        title: "提示",
                        content: e.data.err,
                        showCancel: !1,
                        confirmText: "我知道了",
                        confirmColor: "#1edd14"
                    });
                    else {
                        var s = e.data.data;
                        wx.navigateTo({
                            url: "/pages/examcheck/examcheck?examid=" + t + "&examresultid=" + r + "&rid=" + s
                        });
                    }
                },
                fail: function () {
                    wx.hideLoading();
                }
            });
        }
    },
    gotoEntAssLesson: function (e) {
        var t = e.currentTarget.dataset.state,
            s = e.currentTarget.dataset.compflg,
            a = e.currentTarget.dataset.id;
        t > 1 ? 1 != s ? wx.showModal({
            title: "提示",
            content: "专业测评老师正在批阅，等会儿再来看看吧。",
            showCancel: !1,
            confirmText: "我知道了",
            confirmColor: "#1edd14"
        }) : wx.navigateTo({
            url: "/pages/examreportdetail/examreportdetail?id=" + a + "&type=2"
        }) : wx.navigateTo({
            url: "/pages/levelassessment/levelassessment"
        });
    },
    showdksm: function () {
        var e = this.data.showDksm;
        this.setData({
            showDksm: !e
        });
    },
    scroll(start_time) {
        const timestamp = Number(start_time)
        if (timestamp) {
            wx.pageScrollTo({
                selector: '._'.concat(timestamp),
                duration: 100,
                offsetTop: -50
            })
            return
        }
        const query = wx.createSelectorQuery()
        query.select('#lesson-list-top').boundingClientRect()
        query.select('.header').boundingClientRect()
        query.selectViewport().scrollOffset()
        query.exec(function (result) {
            const anchor = result[0]
            const header = result[1]
            const viewport = result[2]
            if (!anchor || !header || !viewport) {
                return
            }
            const searchShadowBottom = wx.getSystemInfoSync().windowWidth * 10 / 750
            wx.pageScrollTo({
                scrollTop: viewport.scrollTop + anchor.top + searchShadowBottom - header.height,
                duration: 100
            })
        })

    },
    showWhickKidSelecter() {
        this.setData({
            whickKidSelecter: !this.data.whickKidSelecter
        })
    },
    confirmname() {
        this.calendar.clearTodos()
        this.setData({
            whickKidSelecter: false
        })
        this.onLoad()
        this.load()
    },
    cancelname() {
        this.calendar.clearTodos()
        this.setData({
            whickKidSelecter: false,
            name: ''
        })
        this.onLoad()
        this.load()
    },
    gotointerecord: function () {
        wx.navigateTo({
            url: "/pages/interecord/interecord"
        });
    },
    preventSwipe(e) {
        // e.preventDefault()
    },
    onShowDateSelector() {
        var e = this,
            t = this.data.showDateSelector;
        this.setData({
            showDateSelector: !t
        });
        this.calendar.cancelSelectedDates()
        if (this.data.showTimesetter) {
            // debugger
            this.calendar.setTodos({
                // 待办点标记设置
                pos: 'bottom', // 待办点标记位置 ['top', 'bottom']
                dotColor: 'purple', // 待办点标记颜色
                circle: true, // 待办圆圈标记设置（如圆圈标记已签到日期），该设置与点标记设置互斥
                showLabelAlways: true, // 点击时是否显示待办事项（圆点/文字），在 circle 为 true 及当日历配置 showLunar 为 true 时，此配置失效
                dates: this.data.todos
            }).then(() => {
                e.calendar.enableDates(e.data.todos.map(todo => {
                    return `${todo.year}-${todo.month}-${todo.date}`
                })).then(e.setData({
                    showTimesetter: false
                }))
            })
        }
    },
    compDateSeletor: function () {
        const that = this
        try {
            const [{
                year,
                month,
                date
            }] = this.calendar.getSelectedDates()
            const starttime = Date.UTC(year, month - 1, date, -8) / 1000
            if (this.data.showTimesetter) {
                const [{
                    year,
                    month,
                    date
                }] = this.calendar.getTodos()
                const old_time = Date.UTC(year, month - 1, date, -8) / 1000
                const delta_time = starttime - old_time
                // debugger
                if (this.data.name) {
                    app.request({
                        url: this.data.setTimeAPI,
                        data: {
                            old_time,
                            delta_time,
                            name: this.data.name
                        },
                        success(){
                            that.onLoad()
                            that.load()
                        }
                    })
                }
            } else {
                this.scroll(starttime)
            }
        } catch (error) {

        }
        this.setData({
            showDateSelector: false
        })
    },
    whenChangeMonth: function (e) {
        const that = this
        const {
            year,
            month
        } = this.calendar.getCurrentYM()
        this.setData({
            scheduleDate: Date.UTC(year, month - 1, 1, -8),
            success() {
                if (that.data.scheduleDate && that.data.earliestDate > that.data.scheduleDate) {
                    e.loadmore()
                }
            }
        })

    },
    dateSelectorToday: function () {
        //debugger
        this.calendar.jump();
        const { year, month, date } = getLocalDateParts(Date.now())
        this.calendar.cancelSelectedDates()
        this.calendar.setSelectedDates([{
            year,
            month,
            date
        }])
    },
    afterCalendarRender() {
        this.calendar = this.selectComponent('#calendar').calendar
        if (this._pendingCalendarJump) {
            this.calendar.jump(this._pendingCalendarJump)
            this._pendingCalendarJump = null
        }
        // debugger
        const {
            year,
            month
        } = this.calendar.getCurrentYM()
        this.setData({
            scheduleDate: Date.UTC(year, month - 1, 1, -8)
        })
        // console.log(this.data.scheduleDate)
    }
});
