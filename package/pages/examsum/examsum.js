const app = getApp()
Page({
    data: {
        list: !1,
        audioStopSrc: "/static/receiver-cyan.gif",
        audioSrc: "/static/receiver-4.png",
        toIndexImage: "https://www.compass-kids.com/huiben/material/fanhuishouye.png?v=1",
        toShareImage: "/images/sumcard1.png",
        url_pre: "http://qiniu.nicekid.com/",
        isListening: !1,
        isTip: !1,
        isWrong: !1,
        isload: !1,
        exam_id: null,
        touchid: null
    },
    onLoad: function(t) {
        this.innerAudioContext = wx.createInnerAudioContext();
        var i = app.globalData.token, e = t.exam_id, n = this;
        n.setData({
            exam_id: e,
            user_id: i
        }), app.request({
            url: "https://www.compass-kids.com/Vapp/Prereview/wrongQuestionRecord",
            method: "post",
            data: {
                token: i,
                examid: e
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            success: function(t) {
                t.data.length && n.setData({
                    list: t.data
                }), n.setData({
                    isload: !0
                });
            }
        });
    },
    onReady: function() {},
    onShow: function() {},
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {},
    makeimage: function() {
        var t = this;
        wx.showLoading({
            title: "保存到相册中…"
        }), app.request({
            url: "https://www.compass-kids.com/Vbook/Challenge/getSumCardPhoto",
            data: {
                token: t.data.user_id,
                examid: t.data.exam_id
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(i) {
                console.log(i.data);
                var e = i.data.path + "?v=1.0";
                t.generatePhoto(e);
            }
        });
    },
    generatePhoto: function(t) {
        wx.downloadFile({
            url: t,
            success: function(i) {
                wx.saveImageToPhotosAlbum({
                    filePath: i.tempFilePath,
                    success: function(i) {
                        wx.hideLoading(), setTimeout(function() {
                            wx.previewImage({
                                current: t,
                                urls: [ t ]
                            });
                        }, 1500), wx.showToast({
                            title: "海报保存到相册成功，\n快去作业打卡吧。",
                            icon: "none",
                            duration: 2e3
                        });
                    }
                });
            }
        });
    },
    goToHomePage: function() {
        wx.switchTab({
            url: "/pages/index/index"
        });
    },
    onClickAudio: function(t) {
        var i = t.currentTarget.dataset.audiosrc, e = t.currentTarget.dataset.touchid;
        console.log(e);
        var n = this.data.url_pre + i;
        this.audioAction(this.innerAudioContext, n, e);
    },
    audioAction: function(t, i, e) {
        var n = this, a = this.data.isWrong, o = t.src;
        t.stop(), t.src = i, o == i && t.play(), t.autoplay = !0, t.obeyMuteSwitch = !1, 
        t.onPlay(function() {
            !!n.data.isTip && n.data.isTip;
            n.setData({
                isListening: !0,
                touchid: e
            });
        }), t.onEnded(function() {
            n.data.isTip ? n.setData({
                isTip: !0,
                finishTip: !0
            }) : n.setData({
                isListening: !1,
                isTip: !1
            }), a && n.setData({
                isWrong: !1
            });
        }), t.onPause(function() {
            n.data.isTip ? n.setData({
                isTip: !0,
                finishTip: !0
            }) : n.setData({
                isListening: !1,
                isTip: !1
            }), a && n.setData({
                isWrong: !1
            });
        }), t.onStop(function() {
            n.data.isTip ? n.setData({
                isTip: !0,
                finishTip: !0
            }) : n.setData({
                isListening: !1,
                isTip: !1
            }), a && n.setData({
                isWrong: !1
            });
        });
    },
    formatData: function(t) {
        for (var i = t.split("&"), e = {}, n = 0; n < i.length; n++) {
            var a = i[n].split("="), o = a.shift(), s = a.join("=");
            e[o] = s;
        }
        return e;
    }
});