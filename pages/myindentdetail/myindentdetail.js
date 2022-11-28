const app = getApp()
Page({
    data: {
        getUserIndentDetailApi: "https://api.example.com/Vapp/Indent/getUserIndentDetail",
        openMenu: !1
    },
    onLoad: function(t) {
        var e = t.id;
        if (e) {
            var n = app.globalData.token || null;
            if (n) {
                var a = n.userid;
                this.setData({
                    id: e,
                    token: a
                });
            } else wx.navigateTo({
                
            });
        } else wx.navigateBack();
    },
    onReady: function() {},
    onShow: function() {
        var t = this, e = this.data.userid, n = this.data.id, a = this.data.getUserIndentDetailApi;
        app.request({
            url: a,
            data: {
                token: e,
                idtid: n
            },
            success: function(e) {
                if (200 == e.statusCode) {
                    var n = e.data.data;
                    t.setData({
                        indentList: n
                    });
                } else wx.showToast({
                    title: "暂无订单记录",
                    icon: "none"
                });
            }
        });
    },
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {},
    openMenu: function() {
        var t = this.data.openMenu, e = wx.createAnimation();
        t ? (e.right("-150rpx").step(), this.setData({
            menuAnimation: e.export(),
            openMenu: !1
        })) : (e.right("0rpx").step(), this.setData({
            menuAnimation: e.export(),
            openMenu: !0
        }));
    },
    gotobill: function(t) {
        var e = t.currentTarget.dataset.id;
        wx.navigateTo({
            url: "/pages/bill?id=" + e
        });
    }
});



