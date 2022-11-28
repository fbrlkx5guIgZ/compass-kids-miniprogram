const app = getApp()
Page({
    data: {
        getExamPartAPI: "https://api.example.com/Vapp/Exam/getExamPart",
        partList: null,
        lock: [ 0, 1, 1 ],
        sign: 1,
        count: null,
        examid: null,
        scrollLeft: 0
    },
    onLoad: function(t) {
        if (null == t.examid) wx.redirectTo({
            
        }); else {
            if (null != t.partindex && null != t.partindex) var a = parseInt(t.partindex); else a = 0;
            var e = wx.getStorageSync("lock");
            "" == e ? e = [ 0, 1, 1 ] : e[a] = 0, wx.setStorageSync("lock", e), this.setData({
                examid: t.examid,
                lock: e,
                partindex: a
            });
        }
    },
    onShow: function(t) {
        var a = this.data.examid, e = this.data.getExamPartAPI, i = this, n = 278 * this.data.partindex;
        app.request({
            url: e,
            data: {
                examid: a
            },
            success: function(t) {
                wx.setStorageSync("exampartList", t.data.partList), i.setData({
                    partList: t.data.partList,
                    count: t.data.count,
                    scrollLeft: n
                });
            }
        });
    },
    onHide: function() {},
    scroll: function(t) {
        var a = this.data.count, e = t.detail.scrollLeft, i = (t.detail.scrollWidth - 25 * (a - 1)) / a, n = Math.round(e / i) + 1;
        this.setData({
            sign: n
        });
    },
    goAnwser: function(t) {
        var a = t.currentTarget.dataset.id, e = this.data.examid;
        this.data.position;
        wx.redirectTo({
            url: "/pages/exampart/exampart?index=" + a + "&examid=" + e
        });
    }
});




