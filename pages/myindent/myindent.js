const app = getApp()
Page({
    data: {
        getUserIndentListApi: "https://api.example.com/Vapp/Indent/getUserIndentList",
        openMenu: !1
    },
    onLoad: function(t) {
        var e = app.globalData.token || null;
        if (e) {
            var n = e.userid;
            this.setData({
                token: n
            });
        } else wx.navigateTo({
            
        });
    },
    onReady: function() {},
    onShow: function() {
        var t = this, e = this.data.userid, n = this.data.getUserIndentListApi;
        app.request({
            url: n,
            data: {
                token: e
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
    gotodetail: function(t) {
        var e = t.currentTarget.dataset.id;
        wx.navigateTo({
            url: "/pages/myindentdetail?id=" + e
        });
    }
});



