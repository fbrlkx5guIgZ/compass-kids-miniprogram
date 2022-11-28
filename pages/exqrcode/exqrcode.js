const app = getApp()

Page({
    data: {
        bindUser: !1,
        canvasInfo: null,
        visible: !1
    },
    onLoad: function() {
        var e = this;
        wx.checkSession({
            success: function(n) {
                console.log(n);
                var t = app.globalData.token || [];
                console.log(t), 0 != t.length ? e.setData({
                    bindUser: t.user
                }) : wx.navigateTo({
                    
                });
            }
        }), wx.setNavigationBarTitle({
            title: "专属二维码"
        });
    },
    onShow: function(e) {
        var n = this, t = app.globalData.token;
        app.request({
            url: "https://api.example.com/Vapp/Index/qrCode",
            data: {
                token: t.userid
            },
            success: function(e) {
                var a = e.data.img, s = {
                    avatarUrl: t.photo,
                    nickName: t.userenname,
                    codeUrl: a
                };
                n.setData({
                    canvasInfo: s,
                    visible: !0
                });
            }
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
