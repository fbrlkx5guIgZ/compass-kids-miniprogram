const app = getApp()
Page({
    data: {},
    onLoad: function(n) {
        var e = app.globalData.token;
        e || wx.navigateTo({
            
        });
        var o = e.userid, t = wx.getStorageSync("hw"), i = wx.getStorageSync("lessoninfo");
        wx.removeStorageSync("hw"), wx.removeStorageSync("lessoninfo"), t && i || wx.navigateBack();
        var a = t.likes.slice(0, 3);
        t.likes_show = a, this.setData({
            hw: t,
            lessoninfo: i,
            token: o
        });
    },
    onReady: function() {},
    onShow: function() {
        this.innerAudioContext = wx.createInnerAudioContext();
    },
    onHide: function() {},
    playCommentAudio: function(n) {
        var e = n.currentTarget.dataset.audiourl;
        this.innerAudioContext.stop(), this.innerAudioContext.src = e, this.innerAudioContext.play();
    },
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {}
});
