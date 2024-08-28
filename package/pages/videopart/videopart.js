const app = getApp()
Page({
    data: {
        videoprogresswidth: 0,
        changeprcent: 0,
        videoduration: null,
        isplayvideopart: !0
    },
    onLoad: function(t) {},
    onReady: function() {},
    onShow: function() {
        this.videoContext = wx.createVideoContext("partvideo");
    },
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {},
    progresschange: function(t) {
        var e = t.detail.duration, o = t.detail.currentTime, i = parseInt(o / e * 100);
        this.setData({
            videoprogresswidth: i,
            videoduration: e
        });
    },
    dragprogress: function(t) {
        if (null != this.data.videoduration) {
            this.videoContext.pause();
            var e = t.touches[0].pageX;
            this.data.touchE = e;
            var o = parseInt(e - this.data.touchS);
            console.log(o);
            var i = parseInt(o / 240 * 100);
            this.data.videoprogresswidth + i >= 0 && this.setData({
                changeprcent: i
            });
        }
    },
    progresstouchstart: function(t) {
        if (null != this.data.videoduration) {
            var e = t.touches[0].pageX;
            this.data.touchS = e;
        }
    },
    progresstouchend: function(t) {
        var e = this, o = this.data.videoduration;
        if (null != o) {
            var i = this.data.videoprogresswidth + this.data.changeprcent, a = parseInt(o * i / 100);
            this.videoContext.seek(a), this.videoContext.play(), this.setData({
                videoprogresswidth: i,
                changeprcent: 0
            }, function() {
                var t = e.data.videoprogresswidth, o = e.data.changeprcent;
                console.log(t + o);
            });
        }
    },
    videoPlay: function() {
        this.videoContext.play(), this.setData({
            isplayvideopart: !0
        });
    },
    videoPause: function() {
        this.videoContext.pause(), this.setData({
            isplayvideopart: !1
        });
    },
    videoFullscreen: function() {
        this.videoContext.requestFullScreen({
            direction: 0
        });
    }
});
