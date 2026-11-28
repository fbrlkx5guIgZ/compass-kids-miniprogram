const app = getApp()
Page({
    data: {
        isOver: !1,
        lessonhislist: []
    },
    onLoad: function(s) {
        var t = app.getAuthToken();
        if (console.log(t), 0 != t.length) {
            this.setData({
                session: t
            });
            this.getLesson(1);
        }
    },
    onReady: function() {},
    onHide: function() {
        this.setData({
            page: 1
        });
    },
    onUnload: function() {
        this.setData({
            page: 1
        });
    },
    onShow: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {
        this.loadMore();
    },
    onShareAppMessage: function() {},
    loadMore: function() {
        if (!this.data.isOver) {
            var s = this.data.page + 1;
            this.getLesson(s);
        }
    },
    getLesson: function(s) {
        var t = this;
        wx.showLoading({
            title: "加载中……"
        });
        var e = this, a = this.data.session;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Lesson/lessonStatistics/type/json",
            data: {
                    token: app.getAuthToken(),
                page: s
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(a) {
                if (200 == a.statusCode) {
                    var n = t.data.lessonsts ? t.data.lessonsts : a.data.lessonsts, o = parseInt(n.mlleft) + parseInt(n.mlexpend), i = parseInt(n.clleft) + parseInt(n.clexpend), l = parseInt(n.rlleft) + parseInt(n.rlexpend), d = e.data.lessonhislist;
                    d = d.concat(a.data.lessonhislist), e.setData({
                        lessonsts: n,
                        main_all: o,
                        cl_all: i,
                        read_all: l,
                        lessonhislist: d,
                        page: s
                    });
                } else wx.showToast({
                    title: a.data.message,
                    icon: "none",
                    duration: 2e3
                }), e.setData({
                    isOver: !0
                });
                wx.hideLoading();
            }
        });
    }
});
