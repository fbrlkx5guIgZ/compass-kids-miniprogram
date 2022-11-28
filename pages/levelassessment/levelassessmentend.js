const app = getApp()
Page({
    data: {},
    onLoad: function(n) {},
    onReady: function() {},
    onShow: function() {},
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {},
    goIndex: function() {
        wx.switchTab({
            url: "/pages/lessonindex/lessonindex"
        });
    }
});





