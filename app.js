const config = require('./config')

App({
    url(path) {
        if (path.match(/http/)) {
            return path
        } else {
            return this.globalData.base + path
        }
    },
    onLaunch: function () {
        this.installRetiredRequestGuard()
        try {
            this.globalData.envVersion = wx.getAccountInfoSync().miniProgram.envVersion || 'develop'
        } catch (error) {
            this.globalData.envVersion = 'develop'
        }
        wx.getSetting({
            success: function (e) {
                e.authSetting["scope.userInfo"];
            }
        });
    },
    installRetiredRequestGuard() {
        if (wx.__compassKidsRetiredRequestGuard) return
        const request = wx.request.bind(wx)
        wx.request = function (options) {
            options = options || {}
            if (typeof options.url !== 'string' || !options.url.startsWith('retired://')) {
                return request(options)
            }
            const feature = decodeURIComponent(options.url.slice('retired://'.length))
            const result = {
                errMsg: 'request:fail retired endpoint',
                code: 'RETIRED_ENDPOINT',
                feature
            }
            wx.showToast({
                title: '该功能暂未开放',
                icon: 'none'
            })
            if (typeof options.fail === 'function') options.fail(result)
            if (typeof options.complete === 'function') options.complete(result)
            return {
                abort() {},
                onHeadersReceived() {},
                offHeadersReceived() {}
            }
        }
        wx.__compassKidsRetiredRequestGuard = true
    },
    onShow: function () {
        var e = this,
            n = wx.getSystemInfoSync();
        n.windowHeight < n.windowWidth && wx.showModal({
            title: "提示",
            content: "竖屏显示效果更佳\n推荐竖屏使用小程序哦",
            confirmText: "我知道了",
            showCancel: !1,
            confirmColor: "#1edd14",
            success: function (e) {
                e.confirm && console.log("用户点击确定");
            }
        });
        var o = wx.getUpdateManager();
        o.onCheckForUpdate(function (e) {
            console.log(e);
        }), o.onUpdateReady(function () {
            o.applyUpdate();
        }), o.onUpdateFailed(function () {}), wx.setInnerAudioOption && wx.setInnerAudioOption({
            mixWithOther: !1,
            obeyMuteSwitch: !1
        }), wx.setKeepScreenOn && wx.setKeepScreenOn({
            keepScreenOn: !0
        }), wx.getSystemInfo({
            success: function (n) {
                var o = n.model; -
                1 == o.search("iPhone X") && -1 == o.search("iPhone 11") && -1 == o.search("iPhone 11 Pro Max") || (e.globalData.isIphonex = !0);
            }
        });
    },
    globalData: {
        userInfo: null,
        isIphonex: !1,
        base: config.apiBase,
        token: wx.getStorageSync("token") || '',
        admin: wx.getStorageSync('admin') || false,
        lessonStore: {},
        lessonStoreListeners: [],
        lessonListRefreshRequired: false,
        envVersion: 'develop'
    },
    getAuthToken() {
        const token = this.globalData.token
        if (typeof token === 'string') return token
        if (token && typeof token === 'object') return token.token || token.sessionid || ''
        return ''
    },
    setAuthToken(token) {
        const normalized = typeof token === 'string' ? token : token && (token.token || token.sessionid) || ''
        this.globalData.token = normalized
        if (normalized) wx.setStorageSync('token', normalized)
        else wx.removeStorageSync('token')
        return normalized
    },
    clearAuth() {
        this.globalData.token = ''
        this.globalData.admin = false
        wx.removeStorageSync('token')
        wx.removeStorageSync('admin')
        wx.removeStorageSync('session')
        wx.removeStorageSync('zread_userid')
    },
    getLessonKey(lesson) {
        const value = item => item === undefined || item === null ? '' : String(item)
        return [value(lesson.lessonid), value(lesson.classid), value(lesson.cclassid)].join('|')
    },
    getLessonState(key) {
        return this.globalData.lessonStore[key] || null
    },
    setLessonState(key, patch) {
        const previous = this.globalData.lessonStore[key] || {}
        const next = Object.assign({}, previous, patch)
        this.globalData.lessonStore[key] = next
        this.globalData.lessonStoreListeners.slice().forEach(listener => listener(key, next))
        return next
    },
    subscribeLessonState(listener) {
        this.globalData.lessonStoreListeners.push(listener)
        return () => {
            this.globalData.lessonStoreListeners = this.globalData.lessonStoreListeners.filter(item => item !== listener)
        }
    },
    isCourseComplete(state) {
        return Number(state && state.ycompnum) > 0 && Number(state && state.compnum) > 0
    },
    request(obj) {
        obj.data = Object.assign({}, obj.data, {
            token: this.getAuthToken()
        })
        Object.keys(obj.data).forEach(key => {
            if (obj.data[key] === undefined) delete obj.data[key]
        })
        wx.request(obj)
    }
});

