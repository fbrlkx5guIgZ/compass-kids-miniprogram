const app = getApp()
Page({
    data: {
        typeSelectorIndex: 1,
        page: 1,
        nomore: !1,
        showRankTip: !1
    },
    onLoad: function(a) {
        var e = app.globalData.token, t = a.lessonid ? a.lessonid : 0;
        e ? this.setData({
            token: e,
            lessonid: t
        }) : wx.navigateTo({
            
        });
    },
    onReady: function() {},
    onShow: function() {
        var a = this, e = this.data.userid, t = this.data.page, n = this.data.typeSelectorIndex, s = this.data.lessonid;
        app.request({
            url: "https://api.example.com/Vapp/Integral/integralRank",
            data: {
                token: e,
                page: t,
                type: n,
                lessonid: s
            },
            success: function(e) {
                if (200 == e.statusCode) {
                    var t = e.data.rank, n = e.data.topthree, s = e.data.myrank;
                    a.setData({
                        rank: t,
                        topthree: n,
                        myrank: s
                    });
                }
            }
        });
    },
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {
        var a = this, e = this.data.page, t = this.data.typeSelectorIndex, n = this.data.userid, s = this.data.lessonid;
        wx.showLoading({
            title: "加载中……",
            mask: !0
        }), e += 1, app.request({
            url: "https://api.example.com/Vapp/Integral/integralRank",
            data: {
                token: n,
                page: e,
                type: t,
                lessonid: s
            },
            success: function(n) {
                if (200 == n.statusCode) {
                    wx.hideLoading();
                    var s = n.data.rank, o = a.data.rank;
                    o.push.apply(o, s), a.setData({
                        rank: o,
                        page: e,
                        typeSelectorIndex: t
                    });
                } else wx.hideLoading(), a.setData({
                    nomore: !0
                });
            }
        });
    },
    onShareAppMessage: function() {
        return {
            title: "查看:本月积分排名你第几名？",
            path: "/pages/integralrank/integralrank"
        };
    },
    typeSelectorChange: function(a) {
        var e = this, t = a.currentTarget.dataset.index, n = this.data.userid, s = this.data.lessonid;
        wx.showLoading({
            title: "加载中……",
            mask: !0
        }), app.request({
            url: "https://api.example.com/Vapp/Integral/integralRank",
            data: {
                token: n,
                page: 1,
                type: t,
                lessonid: s
            },
            success: function(a) {
                if (200 == a.statusCode) {
                    wx.hideLoading();
                    var n = a.data.rank, s = a.data.topthree, o = a.data.myrank;
                    e.setData({
                        topthree: s,
                        rank: n,
                        page: 1,
                        typeSelectorIndex: t,
                        nomore: !1,
                        myrank: o
                    });
                } else wx.hideLoading(), e.setData({
                    topthree: null,
                    rank: null,
                    myrank: null,
                    page: 1,
                    typeSelectorIndex: t,
                    nomore: !1
                });
            }
        });
    },
    showranktip: function() {
        var a = this.data.showRankTip;
        this.setData({
            showRankTip: !a
        });
    }
});



