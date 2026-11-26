App({
    url(path) {
        if (path.match(/http/)) {
            return path
        } else {
            return this.globalData.base + path
        }
    },
    onLaunch: function () {
        wx.getSetting({
            success: function (e) {
                e.authSetting["scope.userInfo"];
            }
        });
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
        base: 'https://www.compass-kids.com',
        token: wx.getStorageSync("token") || '',
        admin: wx.getStorageSync('admin') || false
    },
    request(obj) {
        // debugger
        obj.data = Object.assign(obj.data, {
            token: this.globalData.token
        })
        wx.request(obj)
    }
});