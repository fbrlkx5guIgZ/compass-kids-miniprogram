const app = getApp()
Page({
    data: {
        stagereport_pre_url: "https://api.example.com/Home/ExamReport/index",
        rxreport_pre_url: "https://api.example.com/Home/ExamReport/getRxreport",
        reportsrc: null
    },
    onLoad: function(e) {
        var t = e.type;
        if (1 == t) {
            var r = e.rid;
            r || wx.navigateBack();
            var a = e.sid;
            a || wx.navigateBack();
            var o = this.data.stagereport_pre_url + "?rid=" + r + "&sid=" + a;
        } else if (2 == t) {
            var n = e.id;
            n || wx.navigateBack();
            o = this.data.rxreport_pre_url + "?id=" + n;
        }
        this.setData({
            reportsrc: o
        });
    },
    onReady: function() {},
    onShow: function() {},
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {}
});




