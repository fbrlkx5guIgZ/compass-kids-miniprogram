const app = getApp()
Page({
    data: {
        isOver: !1,
        page: 0,
        lessonhislist: []
    },
    onLoad: function(s) {
        var t = app.getAuthToken();
        if (console.log(t), 0 != t.length) {
            this.setData({
                authToken: t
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
        var e = this;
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
                    var data = a.data || {}, n = t.data.lessonsts || data.lessonsts || {}, history = Array.isArray(data.lessonhislist) ? data.lessonhislist : [], o = (parseInt(n.mlleft) || 0) + (parseInt(n.mlexpend) || 0), i = (parseInt(n.clleft) || 0) + (parseInt(n.clexpend) || 0), l = (parseInt(n.rlleft) || 0) + (parseInt(n.rlexpend) || 0), d = e.data.lessonhislist.concat(history);
                    e.setData({
                        lessonsts: n,
                        main_all: o,
                        cl_all: i,
                        read_all: l,
                        lessonhislist: d,
                        page: s,
                        isOver: history.length === 0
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
