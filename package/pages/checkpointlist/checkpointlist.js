var e = require("../../../@babel/runtime/helpers/defineProperty");
const app = getApp()
Page({
    data: {
        getPartListAPI: "https://www.compass-kids.com/Vapp/Prereview/getPrereviewResource",
        addPrereviewLockAPI: "https://www.compass-kids.com/Vapp/Prereview/addPrereviewLock",
        resetLockAPI: "https://www.compass-kids.com/Vapp/Prereview/resetLock",
        preIsFinishedAPI: "https://www.compass-kids.com/Vapp/Prereview/preIsFinished",
        gotoClassApi: "https://www.compass-kids.com/Vapp/Lesson/getReplayLessonUrl",
        getReplayApi: "https://www.compass-kids.com/Vapp/Lesson/getReplayLessonUrl",
        sign: 1,
        videoCurrent: 0,
        typeicon: [
            ["/static/checkpoint-video3.png", "/static/checkpoint-video3-no.png"],
            ["/static/checkpoint-cha.png", "/static/checkpoint-cha-no.png"],
            ["/static/checkpoint-listen.png", "/static/checkpoint-listen-no.png"],
            ["/static/checkpoint-record.png", "/static/checkpoint-record-no.png"],
            ["/static/checkpoint-task.png", "/static/checkpoint-task-no.png"],
            ["/static/checkpoint-speak.png", "/static/checkpoint-speak-no.png"],
            ["/static/checkpoint-report.png", "/static/checkpoint-report-no.png"]
        ],
        optionselectorIndex: !1,
        replayShow: !0,
        showPage: !1,
        ycompnum: 0,
        compnum: 0,
        yxresetflg: 0,
        fxresetflg: 0,
        base: app.globalData.base,
        nowindex: 0,
        admin: false
    },
    onLoad: function (e) {
        // debugger
        null != e.classtype && null != e.classlevel && null != e.lessonno || wx.navigateBack();
        var t = app.globalData.token;
        // debugger
        if (t) {
            // debugger
            var s = e.classtype,
                a = e.version,
                o = e.classlevel,
                n = e.lessonno,
                i = e.lessontype,
                r = e.starttime,
                d = e.classid,
                l = e.cclassid,
                c = e.clessonid,
                u = e.lessonid ? e.lessonid : 0,
                p = e.precomplete,
                w = e.isprelesson,
                h = e.displayidx;
            this.setData({
                admin: app.globalData.admin,
                classtype: s,
                classlevel: o,
                lessonno: n,
                lessontype: i,
                starttime: r,
                classid: d,
                lessonid: u,
                cclassid: l,
                clessonid: c,
                displayidx: h,
                optionselectorIndex: h,
                precomplete: p || 0,
                isprelesson: w,
                version: a,
                token: t
            });
        } else {
            wx.navigateBack()
        }
    },
    onReady: function () {
        var e = wx.getSystemInfoSync();
        e.windowHeight < e.windowWidth && wx.showModal({
            title: "提示",
            content: "该版块竖屏显示效果更佳\n推荐竖屏使用哦",
            confirmText: "我知道了",
            showCancel: !1,
            confirmColor: "#1edd14",
            success: function (e) {
                e.confirm && console.log("用户点击确定");
            }
        });
    },
    onShow: function () {
        // debugger
        var e = this,
            t = new Array(),
            s = new Array(),
            a = new Array();
        t.type = this.data.displayidx, s.dataset = t, a.currentTarget = s
        // debugger
        this.optionselectorChange(a);
        const n = this.data.lessonid;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Lesson/getEndLesson",
            data: {
                lessonid: n,
                token: app.globalData.token
            },
            success: function (t) {
                if (200 == t.statusCode) {
                    var s = t.data.datalist[0],
                        a = t.data.tabBarList2;
                    e.setData({
                        lessoninfo: s,
                        tabBarList: a
                    }, () => {
                        e.setData({
                            showPage: !0
                        });
                    })
                    // debugger
                    wx.setStorageSync("lessoninfo", s);
                }
            }
        });
    },
    onHide: function () {},
    onUnload: function () {},
    scroll: function (e) {
        var t = this.data.count,
            s = e.detail.scrollLeft,
            a = (e.detail.scrollWidth - 25 * (t - 1)) / t,
            o = Math.round(s / a) + 1;
        this.setData({
            sign: o
        });
    },
    goAnwser: function (e) {
        // debugger
        var t = app.globalData.token,
            s = !0,
            a = e.currentTarget.dataset.id,
            o = this.data.lessontype
        // debugger
        const n = this.data.classtype,
            i = this.data.classlevel,
            r = this.data.lessonno,
            d = this.data.lessonid,
            l = this.data.version,
            c = this.data.lock || [],
            u = this.data.pflg,
            p = this.data.starttime;
        // debugger
        if (this.data.admin || a <= this.data.nowindex || a == 0) {
            // if (true) {
            if (1 == e.currentTarget.dataset.type || null == e.currentTarget.dataset.type || 36 == e.currentTarget.dataset.parttype)
                if (e.currentTarget.dataset.isnew) {
                    var w = e.currentTarget.dataset.url,
                        h = e.currentTarget.dataset.isfull,
                        g = e.currentTarget.dataset.iscanprogress,
                        v = e.currentTarget.dataset.title;
                    0 == c[a + 1] && (g = !0);
                    var x = "/package/pages/prerevideo/prerevideo?index=" + a + "&lessontype=" + o + "&lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&videourl=" + w + "&lessonid=" + d + "&isfull=" + h + "&version=" + l + "&title=" + v + "&iscanprogress=" + g;
                } else x = "/package/pages/prerepage/prerepage?index=" + a + "&lessontype=" + o + "&lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&lessonid=" + d + "&version=" + l + "&videourl=" + (w = e.currentTarget.dataset.url);
            else if (2 == e.currentTarget.dataset.type) {
                var f = e.currentTarget.dataset.partid;
                x = "/package/pages/prereviewexam/prereviewexam?index=" + a + "&lessontype=" + o + "&lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&lessonid=" + d + "&exam_id=" + e.currentTarget.dataset.examid + "&version=" + l + "&part_id=" + f;
            } else if (3 == e.currentTarget.dataset.type) {
                var y = e.currentTarget.dataset.bookid,
                    m = e.currentTarget.dataset.srctype,
                    T = (x = "/package/pages/listenbook/listenbook?index=" + a + "&lessontype=" + o + "&lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&islesson=" + e.currentTarget.dataset.islesson + "&lessonid=" + d + "&srctype=" + m + "&bookid=" + y + "&version=" + l,
                        wx.getStorageSync("zread_userid"));
                app.request({
                    url: "https://www.compass-kids.com/Vbook/Book/addReadingAction",
                    data: {
                        bookid: y,
                        token: T
                    },
                    header: {
                        "Content-type": "application/json",
                        "Content-Type": "application/x-www-form-urlencoded"
                    },
                    method: "POST",
                    success: function (e) {
                        200 != e.statusCode && "201" != e.statusCode && (console.log(e), s = !1, console.log('addReadingAction Error'));
                    }
                });
            } else if (4 == e.currentTarget.dataset.type) x = "/package/pages/recordbook/recordbook?index=" + a + "&lessontype=" + o + "&lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&lessonid=" + d + "&version=" + l + "&bookid=" + (y = e.currentTarget.dataset.bookid);
            else if (5 == e.currentTarget.dataset.type) x = "/package/pages/recordbook/recordbook?index=" + a + "&lessontype=" + o + "&lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&lessonid=" + d + "&version=" + l + "&bookid=" + (y = e.currentTarget.dataset.bookid);
            else if (6 == e.currentTarget.dataset.type) x = "/package/pages/talkbook/talkbook?index=" + a + "&lessontype=" + o + "&lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&lessonid=" + d + "&version=" + l + "&bookid=" + (y = e.currentTarget.dataset.bookid);
            else if (7 == e.currentTarget.dataset.type) x = "/package/pages/prereviewend/prereviewend?lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&lessontype=" + o + "&starttime=" + p + "&lessonid=" + d + "&sessionid=" + t + "&version=" + l + "&pflg=" + u;
            s && wx.navigateTo({
                url: x
            });
        } else wx.showToast({
            icon: "none",
            title: "完成前面环节才能进行本环节哦"
        });
    },
    makeimage: function (e) {
        var t = this,
            s = wx.getStorageSync("zread_userid"),
            a = e.currentTarget.dataset.examid,
            o = e.currentTarget.dataset.type,
            n = e.currentTarget.dataset.bookid;
        if (2 == o) wx.showLoading({
            title: "图片保存中"
        }), app.request({
            url: "https://www.compass-kids.com/Vbook/Challenge/getSumCardPhoto",
            data: {
                token: s,
                examid: a
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (e) {
                console.log(e.data);
                var s = e.data.path + "?v=1.0";
                t.generatePhoto(s);
            }
        });
        else if (4 == o) {
            wx.showLoading({
                title: "保存到相册中…"
            });
            app.request({
                url: "https://www.compass-kids.com/Vbook/Savephoto/getRecordPhoto",
                data: {
                    opusid: "",
                    bookid: n,
                    token: s
                },
                header: {
                    "content-type": "application/json",
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                method: "POST",
                success: function (e) {
                    if (200 == e.statusCode) {
                        var t = e.data.path,
                            s = Date.parse(new Date());
                        t = t + "?v=" + s, wx.downloadFile({
                            url: t,
                            success: function (e) {
                                wx.saveImageToPhotosAlbum({
                                    filePath: e.tempFilePath,
                                    success: function (e) {
                                        wx.hideLoading(), setTimeout(function () {
                                            wx.previewImage({
                                                current: t,
                                                urls: [t]
                                            });
                                        }, 1500), wx.showToast({
                                            title: "已保存到手机相册，\n快分享到朋友圈吧。",
                                            icon: "none",
                                            duration: 2e3
                                        });
                                    }
                                });
                            }
                        });
                    } else wx.showToast({
                        title: e.data.message,
                        icon: "none",
                        duration: 2e3
                    });
                }
            });
        }
    },
    savePhoto: function () {
        wx.showLoading({
            title: "保存到相册中…"
        });
        app.request({
            url: "https://www.compass-kids.com/Vbook/Savephoto/getRecordPhoto",
            data: {
                opusid: "",
                days: days,
                score: score
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (e) {
                if (200 == e.statusCode) {
                    var t = e.data.path,
                        s = Date.parse(new Date());
                    t = t + "?v=" + s, wx.downloadFile({
                        url: t,
                        success: function (e) {
                            wx.saveImageToPhotosAlbum({
                                filePath: e.tempFilePath,
                                success: function (e) {
                                    wx.hideLoading(), setTimeout(function () {
                                        wx.previewImage({
                                            current: t,
                                            urls: [t]
                                        });
                                    }, 1500), wx.showToast({
                                        title: "已保存到手机相册，\n快分享到朋友圈吧。",
                                        icon: "none",
                                        duration: 2e3
                                    });
                                }
                            });
                        }
                    });
                } else wx.showToast({
                    title: e.data.message,
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    generatePhoto: function (e) {
        wx.downloadFile({
            url: e,
            success: function (t) {
                wx.saveImageToPhotosAlbum({
                    filePath: t.tempFilePath,
                    success: function (t) {
                        wx.hideLoading(), setTimeout(function () {
                            wx.previewImage({
                                current: e,
                                urls: [e]
                            });
                        }, 1500), wx.showToast({
                            title: "保存成功，快分享到朋友圈吧",
                            icon: "none",
                            duration: 2e3
                        });
                    }
                });
            }
        });
    },
    addPrereviewLock: function (e, t, s, a, o, n, i, r, callback) {
        // debugger
        var d = app.globalData.token;
        app.request({
            url: r,
            data: {
                token: d,
                lessonno: t,
                classtype: s,
                level: a,
                type: o,
                lessonid: e,
                lock: n,
                count_lock: i
            },
            success: callback || function (e) {
                200 != e.statusCode && wx.showToast({
                    title: "关卡写入失败，请重试",
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    videoend: function () {
        var e = this.data.lessontype,
            t = this.data.lessonno,
            s = this.data.classtype,
            a = this.data.classlevel,
            o = this.data.index + 1,
            n = this.data.addPrereviewLockAPI,
            i = this.data.count;
        // debugger
        this.addPrereviewLock(t, s, a, e, o, i, n), this.setData({
            prerevideo_play: !1
        }), this.onShow();
    },
    closevideo: function () {
        var e = this;
        wx.showModal({
            title: "提示",
            content: "关闭视频无法完成关卡哦",
            success: function (t) {
                if (t.confirm) {
                    e.setData({
                        prerevideo_play: !1
                    });
                } else t.cancel;
            }
        });
    },
    videotimechange: function (e) {
        var t = this.data.videoCurrent;
        if (1 != this.data.videoflg) {
            var s = e.detail.currentTime;
            s - t > 3 ? (this.setData({
                videoflg: 1
            }), this.videoContext.seek(t), this.videoContext.play(), this.setData({
                videoflg: 0
            })) : (t = s, this.setData({
                videoCurrent: t,
                videoflg: 0
            }));
        }
    },
    videoClick: function () {
        var e = this.data.videostatus;
        e ? (this.videoContext.pause(), e = !1, this.setData({
            videostatus: e
        })) : (this.videoContext.play(), e = !0, this.setData({
            videostatus: e
        }));
    },
    gotoSign: function () {
        var e = this.data.lessonno,
            t = app.globalData.token,
            s = this.data.classtype,
            a = this.data.classlevel,
            o = this.data.lessontype,
            n = this.data.lessonid,
            i = this.data.preIsFinishedAPI;
        app.request({
            url: i,
            data: {
                token: t,
                lessonno: e,
                classtype: s,
                classlevel: a,
                lessontype: o,
                lessonid: n
            },
            success: function (t) {
                200 == t.statusCode ? "-1" == t.data.lock ? wx.navigateTo({
                    url: "/package/pages/prereviewend/prereviewend?lessonno=" + e + "&classtype=" + s + "&classlevel=" + a + "&lessontype=" + o
                }) : wx.showToast({
                    title: "关卡未完成",
                    icon: "none",
                    duration: 2e3
                }) : wx.showToast({
                    title: "服务异常，请重试。",
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    gotoWrongPart: function () {
        var e = this.data.lessonno,
            t = app.globalData.token,
            s = this.data.classtype,
            a = this.data.classlevel,
            o = this.data.lessontype,
            n = this.data.lessonid,
            i = this.data.preIsFinishedAPI,
            r = this.data.partList;
        app.request({
            url: i,
            data: {
                token: t,
                lessonno: e,
                classtype: s,
                classlevel: a,
                lessontype: o,
                lessonid: n
            },
            success: function (e) {
                if (200 == e.statusCode)
                    if ("-1" == e.data.lock) {
                        for (var t = 0; t < r.length; t++)
                            if (2 == r[t].type) {
                                var s = r[t].examid;
                                break;
                            }
                        wx.navigateTo({
                            url: "/package/pages/examsum/examsum?exam_id=" + s
                        });
                    } else wx.showToast({
                        title: "关卡未完成",
                        icon: "none",
                        duration: 2e3
                    });
                else wx.showToast({
                    title: "服务异常，请重试。",
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    optionselectorChange: function (e) {
        //   debugger
        var t = e.currentTarget.dataset.type,
            s = this.data.classtype,
            a = this.data.classlevel,
            o = this.data.lessonno,
            n = t,
            i = this.data.starttime,
            r = this.data.classid,
            d = this.data.lessonid,
            l = app.globalData.token,
            c = this.data.getPartListAPI,
            u = wx.getStorageSync("zread_userid"),
            p = this.data.addPrereviewLockAPI,
            w = (this.data.precomplete,
                this.data.isprelesson, i = this.data.starttime, Date.parse(new Date()), this.data.ycompnum),
            h = this.data.yxresetflg;
        this.data.pflg;
        if (!this.data.admin && n >= 2 && w > 0 && h < 1) wx.showToast({
            icon: "none",
            title: "先完成基础关打卡后再来做提升关吧",
            duration: 3e3
        });
        else {
            var g = this;
            app.request({
                url: c,
                method: "POST",
                data: {
                    classtype: s,
                    classlevel: a,
                    lessonno: o,
                    lessontype: n,
                    starttime: i,
                    classid: r,
                    lessonid: d,
                    token: app.globalData.token,
                    book_userid: u
                },
                header: {
                    "content-type": "application/x-www-form-urlencoded"
                },
                success: function (res) {
                    if (200 == res.statusCode) {
                        // debugger
                        if (res.data.length === 0) {
                            // debugger
                            g.addPrereviewLock(d, o, s, a, n, 0, i, p, () => {
                                g.optionselectorChange(e)
                            });
                            return
                        }

                        var i = res.data.count;
                        t < 3 && g.addPrereviewLock(d, o, s, a, n, 0, i, p);
                        var r = res.data.replayShow;
                        wx.removeStorageSync("partList"), wx.setStorageSync("partList", res.data.partList)
                        g.setData({
                            partList: res.data.partList,
                            count: res.data.count,
                            lock: res.data.lock,
                            nowindex: res.data.index,
                            // nowindex: 10,
                            pflg: res.data.pflg,
                            tflg: res.data.tflg,
                            ctime: res.data.ctime,
                            optionselectorIndex: t,
                            lessontype: n,
                            ishwurl: res.data.ishwurl,
                            displayidx: t,
                            replayShow: r,
                            ycompnum: res.data.ycompnum,
                            compnum: res.data.compnum,
                            yxresetflg: res.data.yxresetflg,
                            fxresetflg: res.data.fxresetflg
                        });
                    } else wx.showToast({
                        title: "课节暂无该环节",
                        icon: "none",
                        duration: 2e3
                    });
                }
            });
        }
    },
    gotoHwwall: function () {
        var e = this.data.classlevel,
            t = this.data.lessonno,
            s = this.data.lessonid,
            a = this.data.starttime,
            o = this.data.pflg;
        wx.navigateTo({
            url: "/package/pages/homeworkwall/homeworkwall?classlevel=" + e + "&lessonno=" + t + "&lessonid=" + s + "&starttime=" + a + "&pflg=" + o
        });
    },
    feedbackAction: function (e) {
        var t = e.currentTarget.dataset.classid,
            s = e.currentTarget.dataset.lessonid,
            a = e.currentTarget.dataset.tid,
            o = app.globalData.token;
        if (t && s && o) {
            var n = "/pages/feedback/feedback?classid=" + t + "&lessonid=" + s + "&tid=" + a + "&userid=" + o;
            console.log(n), wx.navigateTo({
                url: n
            });
        } else wx.showToast({
            title: "课节暂停评价或登录过期。",
            icon: "none",
            duration: 3e3
        });
    },
    replayAction: function (t) {
        var s = t.currentTarget.dataset.lessonname,
            a = t.currentTarget.dataset.cclassid,
            o = t.currentTarget.dataset.clessonid;
        null != a || null != o ? app.request({
            url: this.data.getReplayApi,
            data: {
                token: app.globalData.token,
                token: app.globalData.token,
                lessonname: s,
                cclassid: a,
                clessonid: o,
                serviceid: 2
            },
            success: function (t) {
                if (console.log("服务器返回status：" + t.statusCode), 200 == t.statusCode) wx.showToast({
                    title: "申请回放成功\r\n回放链接已发送至「Compass Kids」微信公众号",
                    icon: "none",
                    duration: 3e3
                });
                else if ("401" == t.statusCode) wx.showToast({
                    title: "该课节暂未开放回放\r\n请联系专属班主任",
                    icon: "none",
                    duration: 3e3
                });
                else if ("403" == t.statusCode) wx.showToast({
                    title: "申请回放失败\r\n旷课课节不支持回放功能",
                    icon: "none",
                    duration: 3e3
                });
                else if (404 == t.statusCode) wx.showToast({
                    title: "申请回放失败\r\n请联系专属班主任",
                    icon: "none",
                    duration: 3e3
                });
                else if ("500" == t.statusCode) wx.showToast({
                    title: "申请回放失败\r\n由于您未绑定「Compass Kids」微信公众号\r\n暂无法接收回放服务信息",
                    icon: "none",
                    duration: 3e3
                });
                else {
                    var s;
                    wx.showToast((e(s = {
                        title: "申请回放失败\r\n请联系专属班主任",
                        icon: "none"
                    }, "icon", "none"), e(s, "duration", 3e3), s));
                }
            }
        }) : wx.showToast({
            title: "该课节暂未开放回放\r\n请联系专属班主任",
            icon: "none",
            duration: 3e3
        });
    },
    gotoClassAction: function (t) {
        var s = t.currentTarget.dataset.lessonname,
            a = t.currentTarget.dataset.cclassid,
            o = t.currentTarget.dataset.clessonid,
            n = t.currentTarget.dataset.lock;
        if (n) return console.log(n), void wx.showToast({
            title: "该课程还未解锁。",
            icon: "none",
            duration: 3e3
        });
        "null" != a && "null" != o ? app.request({
            url: this.data.gotoClassApi,
            data: {
                token: app.globalData.token,
                token: app.globalData.token,
                lessonname: s,
                cclassid: a,
                clessonid: o,
                serviceid: 1
            },
            success: function (t) {
                if (console.log("服务器返回status：" + t.statusCode), 200 == t.statusCode) wx.showToast({
                    title: "申请监课成功\r\n监课链接已发送至「Compass Kids」微信公众号",
                    icon: "none",
                    duration: 3e3
                });
                else if ("401" == t.statusCode) wx.showToast({
                    title: "该课节暂未排课\r\n请于开课当日16:00以后申请监课",
                    icon: "none",
                    duration: 3e3
                });
                else if (404 == t.statusCode) wx.showToast({
                    title: "申请监课失败\r\n请联系专属班主任",
                    icon: "none",
                    duration: 3e3
                });
                else if ("500" == t.statusCode) wx.showToast({
                    title: "申请监课失败\r\n由于您未绑定「Compass Kids」微信公众号\r\n暂无法接监课放服务信息",
                    icon: "none",
                    duration: 3e3
                });
                else {
                    var s;
                    wx.showToast((e(s = {
                        title: "申请监课失败\r\n请联系专属班主任",
                        icon: "none"
                    }, "icon", "none"), e(s, "duration", 3e3), s));
                }
            }
        }) : wx.showToast({
            title: "该课节暂未排课\r\n请于开课当日16:00以后申请监课",
            icon: "none",
            duration: 3e3
        });
    },
    resetLock: function (e) {
        var t = this.data.yxresetflg,
            s = this.data.fxresetflg;
        if (t && s) {
            var a = this.data.userid,
                o = this.data.lessonid,
                n = this.data.classtype,
                i = this.data.lessontype,
                r = this.data.classlevel,
                d = this.data.lessonno,
                l = this.data.resetLockAPI,
                c = this;
            wx.showModal({
                title: "重置提示",
                content: "重置后将重新闯关，\n是否重置？",
                cancelText: "再想想",
                confirmText: "确定重置",
                success: function (e) {
                    e.confirm ? app.request({
                        url: l,
                        method: "POST",
                        data: {
                            classtype: n,
                            classlevel: r,
                            lessonno: d,
                            lessontype: i,
                            lessonid: o,
                            token: a
                        },
                        header: {
                            "content-type": "application/x-www-form-urlencoded"
                        },
                        success: function (e) {
                            if (200 == e.statusCode) {
                                var t = new Array(),
                                    s = new Array(),
                                    a = new Array();
                                t.type = e.data.lessontype, s.dataset = t, a.currentTarget = s, c.optionselectorChange(a);
                            } else wx.showToast({
                                icon: "none",
                                title: e.data.error,
                                duration: 3e3
                            });
                        }
                    }) : e.cancel;
                }
            });
        } else {
            if (!t) var u = "完成所有关卡后可重置哦，\n前三次重做可得更多积分。";
            else u = "完成所有关卡后可重置哦，\n前三次重做可得更多积分。";
            wx.showModal({
                title: "重置提示",
                content: u,
                showCancel: !1,
                confirmText: "我知道了",
                confirmColor: "#1edd14",
                success: function (e) {
                    e.confirm;
                }
            });
        }
    }
});
