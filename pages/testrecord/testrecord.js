const app = getApp()
Page({
    data: {
        recording: !1
    },
    onLoad: function(n) {
        this.innerAudioContext = wx.createInnerAudioContext(), this.innerAudioContext.autoplay = !0, 
        this.innerAudioContext.obeyMuteSwitch = !1, this.recorderManager = wx.getRecorderManager(), 
        this.recordAction();
    },
    onReady: function() {},
    onShow: function() {
        this.innerAudioContext.src = "https://resources.example.com/huiben/aopus/L1/Big/raz_big_p3_text.mp3";
    },
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {},
    recordController: function() {
        var n = this.data.recording;
        if (n) n = !1, this.setData({
            recording: n
        }), this.recorderManager.stop(); else {
            n = !0, this.setData({
                recording: n
            });
            this.recorderManager.start({
                duration: 6e4,
                sampleRate: 44100,
                numberOfChannels: 1,
                encodeBitRate: 192e3,
                format: "mp3",
                frameSize: 50
            });
        }
    },
    recordAction: function() {
        this.recorderManager.onStart(function() {
            console.log("start");
        }), this.recorderManager.onStop(function(n) {
            console.log("end");
        });
    }
});

