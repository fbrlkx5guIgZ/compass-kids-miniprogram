const app = getApp()

Page({
    data: {
        bindUser: !1
    },
    onLoad: function() {
        var e = this;
        wx.checkSession({
            success: function(n) {
                console.log(n);
                var t = app.globalData.token || [];
                console.log(t), 0 != t.length && e.setData({
                    bindUser: t.user
                });
            }
        }), wx.setNavigationBarTitle({
            title: "用户协议"
        });
    },
    onShareAppMessage: function(e) {
        return {
            title: "Compass Kids",
            path: "/pages/center/center",
            success: function(e) {},
            fail: function(e) {}
        };
    }
});
