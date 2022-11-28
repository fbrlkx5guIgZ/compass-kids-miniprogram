const app = getApp()
Page({
    data: {
        page: 1,
        isOver: !1
    },
    onLoad: function(e) {},
    onReady: function() {},
    onShow: function() {
        var e = this, n = app.globalData.token || null;
        if (n) {
            var t = app.globalData.token || null, a = app.globalData.token || null, o = app.globalData.token || 0;
            this.setData({
                photo: t,
                nickname: a,
                level: o
            });
            var s = this.data.page;
            app.request({
                url: "https://api.example.com/Vapp/Integral/getIntegralrecord",
                data: {
                    token: n,
                    page: s
                },
                success: function(n) {
                    if (200 == n.statusCode) {
                        var t = n.data.interecord, a = n.data.intesum, o = n.data.inteconsume, s = app.globalData.token;
                        e.setData({
                            interecord: t,
                            intesum: a,
                            inteconsume: o,
                            intenow: s
                        });
                    } else e.setData({
                        interecord: 0,
                        intesum: 0,
                        inteconsume: 0,
                        intenow: 0
                    });
                }
            });
        } else wx.navigateTo({
            
        });
    },
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {
        var e = this;
        wx.showLoading({
            title: "加载中……"
        });
        var n = this.data.page;
        n += 1;
        var t = app.globalData.token;
        app.request({
            url: "https://api.example.com/Vapp/Integral/getIntegralrecord",
            data: {
                token: t,
                page: n
            },
            success: function(t) {
                if (wx.hideLoading(), 200 == t.statusCode) {
                    var a = t.data.interecord, o = t.data.intesum, s = t.data.inteconsume, i = app.globalData.token, r = e.data.interecord;
                    r.push.apply(r, a), e.setData({
                        interecord: r,
                        intesum: o,
                        inteconsume: s,
                        intenow: i,
                        page: n
                    });
                } else e.setData({
                    isOver: !0
                });
            },
            fail: function() {
                wx.hideLoading();
            }
        });
    },
    onShareAppMessage: function() {}
});



