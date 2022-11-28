const app = getApp()
Page({
    data: {
        getExamPartAPI: "https://api.example.com/Vapp/Exam/getExamPartWithRightAndWrong",
        partList: null,
        examid: null,
        examresultid: null,
        rid: null
    },
    onLoad: function(t) {
        null == t.examid ? wx.redirectTo({
            
        }) : this.setData({
            rid: t.rid,
            examid: t.examid,
            examresultid: t.examresultid
        });
    },
    onReady: function() {
        var t = this;
        wx.getSystemInfo({
            success: function(a) {
                var e = a.windowHeight, i = a.windowWidth;
                e < i && wx.showModal({
                    title: "提示",
                    content: "该版块竖屏显示效果更佳\n推荐竖屏使用哦",
                    confirmText: "我知道了",
                    showCancel: !1,
                    confirmColor: "#1edd14",
                    success: function(t) {
                        t.confirm && console.log("用户点击确定");
                    }
                }), i > e && e < 947 && (e = 947.3333333), t.setData({
                    windowHeight: e,
                    windowWidth: i
                });
            }
        });
    },
    onShow: function() {
        var t = this.data.examid, a = this.data.examresultid, e = this.data.getExamPartAPI, i = this;
        app.request({
            url: e,
            data: {
                examid: t,
                examresultid: a
            },
            success: function(t) {
                wx.setStorageSync("exampartList", t.data.partList), i.setData({
                    partList: t.data.partList
                });
            }
        });
    },
    onHide: function() {},
    onUnload: function() {},
    goAnwser: function(t) {
        var a = t.currentTarget.dataset.id, e = t.currentTarget.dataset.qindex, i = this.data.examid, n = this.data.examresultid, d = this.data.rid;
        wx.navigateTo({
            url: "/pages/exampartcheck/exampartcheck?index=" + a + "&examid=" + i + "&partposition=" + e + "&examresultid=" + n + "&rid=" + d
        });
    },
    getReport: function() {
        var t = app.globalData.token, a = this.data.rid;
        wx.navigateTo({
            url: "/pages/examreportdetail/examreportdetail?rid=" + a + "&sid=" + t + "&type=1"
        });
    }
});




