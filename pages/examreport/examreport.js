const app = getApp()
Page({
    data: {
        catReportAPI: "https://api.example.com/Vapp/Exam/getReportList",
        reportList: []
    },
    onLoad: function(t) {
        var e = this.data.catReportAPI, a = app.globalData.token, o = this;
        app.request({
            url: e,
            method: "POST",
            data: {
                token: a
            },
            header: {
                "content-type": "application/x-www-form-urlencoded"
            },
            success: function(t) {
                if (console.log(t), 200 == t.statusCode) {
                    var e = t.data.data;
                    o.setData({
                        reportList: e
                    });
                } else wx.showToast({
                    title: "暂无可查询的报告",
                    icon: "none",
                    duration: 2e3
                });
            }
        }), wx.setNavigationBarTitle({
            title: "测评报告"
        });
    },
    onReady: function() {},
    onShow: function() {},
    onHide: function() {},
    onUnload: function() {},
    catreport: function(t) {
        var e = t.currentTarget.dataset.rid, a = app.globalData.token;
        wx.navigateTo({
            url: "/pages/examreportdetail/examreportdetail?rid=" + e + "&sid=" + a + "&type=1"
        });
    }
});




