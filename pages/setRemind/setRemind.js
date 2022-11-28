const app = getApp()
Page({
    data: {
        remindList: [ {
            id: 1,
            title: "上课提醒",
            flag: 0
        }, {
            id: 2,
            title: "阅读课预约提醒",
            flag: 0
        }, {
            id: 8,
            title: "活动提醒",
            flag: 0
        }, {
            id: 16,
            title: "放假通知",
            flag: 0
        }, {
            id: 32,
            title: "作业批改提醒",
            flag: 0
        } ]
    },
    onLoad: function(t) {
        var e = app.globalData.token || [];
        console.log(e), 0 != e.length && (this.setData({
            session: e
        }), this.getRemind(e.userid));
    },
    onReady: function() {},
    onShow: function() {},
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {},
    getRemind: function(t) {
        var e = this, n = {
            vapp_bind_id: app.globalData.token
        };
        app.request({
            url: "https://api.example.com/Vapp/User/getRemind/type/json",
            data: n,
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(t) {
                if (200 == t.statusCode) {
                    for (var n = t.data.vmsgflg, i = e.data.remindList, a = 0; a < i.length; a++) n & i[a].id && (i[a].flag = 1);
                    e.setData({
                        remindList: i
                    });
                } else wx.showToast({
                    title: t.data.message,
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    switchChange1: function(t) {
        var e = t.detail.value ? 1 : 0;
        this.setRemind(1, e);
    },
    switchChange2: function(t) {
        var e = t.detail.value ? 1 : 0;
        this.setRemind(2, e);
    },
    switchChange4: function(t) {
        var e = t.detail.value ? 1 : 0;
        this.setRemind(4, e);
    },
    switchChange8: function(t) {
        var e = t.detail.value ? 1 : 0;
        this.setRemind(8, e);
    },
    switchChange16: function(t) {
        var e = t.detail.value ? 1 : 0;
        this.setRemind(16, e);
    },
    switchChange32: function(t) {
        var e = t.detail.value ? 1 : 0;
        this.setRemind(32, e);
    },
    setRemind: function(t, e) {
        var n = app.globalData.token;
        wx.showLoading({
            title: "设置中……"
        });
        this.data.session;
        var i = {
            vapp_bind_id: n,
            vmsgflg: t,
            flag: e
        };
        app.request({
            url: "https://api.example.com/Vapp/User/setRemind/type/json",
            data: i,
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(t) {
                wx.hideLoading(), wx.showToast({
                    title: t.data.message,
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    }
});


