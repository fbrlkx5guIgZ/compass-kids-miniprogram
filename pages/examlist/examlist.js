const app = getApp()
Page({
    data: {
        getExamPartAPI: "https://api.example.com/Vapp/Exam/getExamPart",
        partList: null,
        examid: null,
        examresultid: null,
        showRoleTip: !1
    },
    onLoad: function(t) {
        null == t.examid ? wx.redirectTo({
            
        }) : this.setData({
            examid: t.examid,
            examresultid: t.examresultid
        });
    },
    onReady: function() {
        var t = wx.getSystemInfoSync(), a = t.windowHeight, e = t.windowWidth;
        a < e && wx.showModal({
            title: "提示",
            content: "该版块竖屏显示效果更佳\n推荐竖屏使用哦",
            confirmText: "我知道了",
            showCancel: !1,
            confirmColor: "#1edd14",
            success: function(t) {
                t.confirm && console.log("用户点击确定");
            }
        }), e > a && a < 947 && (a = 947.3333333), this.setData({
            windowHeight: a,
            windowWidth: e
        });
    },
    onShow: function(t) {
        var a = this.data.examid, e = this.data.examresultid, i = this.data.getExamPartAPI, s = this;
        app.request({
            url: i,
            data: {
                examid: a,
                examresultid: e
            },
            success: function(t) {
                wx.setStorageSync("exampartList", t.data.partList), s.setData({
                    examtitle: t.data.examtitle,
                    partList: t.data.partList
                });
            }
        });
    },
    onHide: function() {},
    goAnwser: function(t) {
        var a = t.currentTarget.dataset.id, e = t.currentTarget.dataset.qindex, i = this.data.examid, s = this.data.examresultid;
        wx.navigateTo({
            url: "/pages/exampart/exampart?index=" + a + "&examid=" + i + "&partposition=" + e + "&examresultid=" + s
        });
    },
    submitExamBefore: function() {
        for (var t = !0, a = this.data.partList, e = 0; e < a.length; e++) for (var i = 0; i < a[e].questions.length; i++) a[e].questions[i][2] || (t = !1);
        t ? this.submitExam() : wx.showModal({
            title: "提示",
            content: "题目还没有做完哦，继续做完题目再交卷吧。",
            confirmColor: "#1afa29",
            confirmText: "我知道了",
            showCancel: !1,
            success: function(t) {
                t.confirm || t.cancel;
            }
        });
    },
    submitExam: function() {
        var t = this.data.examid, a = this.data.examresultid;
        wx.redirectTo({
            url: "/pages/exampartend/exampartend?examid=" + t + "&examresultid=" + a
        });
    },
    showroletip: function() {
        var t = this.data.showRoleTip;
        this.setData({
            showRoleTip: !t
        });
    }
});




