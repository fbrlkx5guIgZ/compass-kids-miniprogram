var t;

Component({
    properties: {
        inteNotice: {
            type: Boolean,
            value: !1,
            observer: function(e) {
                var a = this;
                console.log(this.data.autoclose), e && this.data.autoclose && (this.audioPlay(), 
                t = setTimeout(function() {
                    a.setData({
                        inteNotice: !1
                    });
                }, 4500));
            }
        },
        inte: {
            type: String,
            value: "1"
        },
        inteText: {
            type: String,
            value: ""
        },
        autoclose: {
            type: Boolean,
            value: !0
        }
    },
    data: {
        audioUrl: "/static/daka.mp3"
    },
    methods: {
        handleClose: function() {
            var e = this.data.dakaAudioContext;
            e && (e.destroy(), clearTimeout(t)), this.triggerEvent("close");
        },
        audioPlay: function() {
            var t = this.data.audioUrl, e = wx.createInnerAudioContext();
            e.src = t, e.play(), this.setData({
                dakaAudioContext: e
            });
        }
    }
});
