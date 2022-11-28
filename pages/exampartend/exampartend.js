const app = getApp()
Page({
    data: {
        examid: null,
        checkExamAPI: "https://api.example.com/Vapp/Exam/checkExam",
        finishExamAPI: "https://api.example.com/Vapp/Exam/finishExam",
        isOk: !0
    },
    onLoad: function(e) {
        if (e.lessonid && void 0 !== e.lessonid) a = e.lessonid; else var a = wx.getStorageSync("examInfo").lessonid;
        this.setData({
            examid: e.examid,
            examresultid: e.examresultid,
            lessonid: a
        });
    },
    onReady: function() {},
    onShow: function() {
        var e = this.data.finishExamAPI, a = this.data.examid, n = app.globalData.token, t = this.data.examresultid, i = this.data.lessonid, o = this;
        app.request({
            url: e,
            method: "POST",
            data: {
                examid: a,
                token: n,
                examresultid: t,
                lessonid: i
            },
            header: {
                "content-type": "application/x-www-form-urlencoded"
            },
            success: function(e) {
                500 == e.statusCode ? (o.setData({
                    isOK: !1
                }), wx.showToast({
                    title: "答题数据传送出错，请退出重试。",
                    icon: "none",
                    duration: 3e3,
                    complete: function() {
                        wx.redirectTo({
                            url: "/pages/exampartlist/exampartlist?examid=" + a
                        });
                    }
                })) : 200 == e.statusCode && (wx.removeStorageSync("examInfo"), wx.removeStorageSync("exampartList"));
            }
        });
    },
    goIndex: function() {
        wx.switchTab({
            url: "/pages/lessonindex/lessonindex"
        });
    },
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {}
});




