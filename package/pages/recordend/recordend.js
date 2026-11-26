var e = require("../../../@babel/runtime/helpers/defineProperty");

const app = getApp()
Page({
    data: e({
        tutorImage: "https://www.compass-kids.com/huiben/material/listen-end-lesson.gif",
        listenIcon: "/static/listenicon.png",
        isshareIframeShow: !1,
        isGold: !1,
        goldImage: "https://www.compass-kids.com/huiben/material/share-golds.png",
        shareopus: !0
    }, "isshareIframeShow", !0),
    onLoad: function(e) {
        var o = e.opusid, t = e.isSuccess, a = wx.getStorageSync("zread_userid");
        a ? this.setData({
            token: a,
            opusid: o,
            isSuccess: t
        }) : wx.navigateTo({
            
        });
    },
    onReady: function() {},
    onShow: function() {
        var e = this, o = this.data.opusid;
        app.request({
            url: "https://www.compass-kids.com/Vbook/Book/getEndRecordData",
            data: {
                opusid: o
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(o) {
                var t = o.data.opus_info, a = o.data.user_info, s = a.in_21, n = a.power, i = e.data.isSuccess, r = t.score, u = e.getScoreStyle(r);
                e.setData({
                    score: r,
                    opus_info: t,
                    user_info: a,
                    user_power: n,
                    wordscolor: u.wordscolor
                }), "1" == s && 1 == i ? e.afterRelease() : 1 == i && e.addGold();
            }
        });
    },
    onShareAppMessage: function() {
        var e = this.data.user_info, o = this.data.opus_info;
        if ("1" == e.in_21) var t = e.days, a = e.nickname + "坚持读绘本第" + t + "天，21天养成好习惯"; else a = e.nickname + "的配音作品《" + o.rname + "》真棒，快来送花吧……";
        return {
            title: a,
            imageUrl: o.rcover,
            path: "/pages/showopus/showopus?opusid=" + o.id + "&advcode=" + e.advcode
        };
    },
    followTeacher: function() {
        wx.navigateTo({
            url: "/pages/course/tykcourse/tykcourse"
        });
    },
    jumpShowOpus: function(e) {
        var o = e.currentTarget.dataset.opusid;
        wx.navigateTo({
            url: "/pages/showopus/showopus?opusid=" + o
        });
    },
    shareIframeShow: function() {
        this.setData({
            isshareIframeShow: !0
        });
    },
    closeIframe: function() {
        this.setData({
            isshareIframeShow: !1,
            isGold: !1
        });
    },
    savePhoto: function() {
        wx.showLoading({
            title: "保存到相册中…"
        });
        var e = this.data.opusid, o = this.data.user_info, t = null != this.data.opus_info.score ? this.data.opus_info.score : "", a = "";
        "1" == o.in_21 && (a = o.days), app.request({
            url: "https://www.compass-kids.com/Vbook/Savephoto/getRecordPhoto",
            data: {
                opusid: e,
                days: a,
                score: t
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(e) {
                if (200 == e.statusCode) {
                    var o = e.data.path, t = Date.parse(new Date());
                    o = o + "?v=" + t, wx.downloadFile({
                        url: o,
                        success: function(e) {
                            wx.saveImageToPhotosAlbum({
                                filePath: e.tempFilePath,
                                success: function(e) {
                                    wx.hideLoading(), setTimeout(function() {
                                        wx.previewImage({
                                            current: o,
                                            urls: [ o ]
                                        });
                                    }, 1500), wx.showToast({
                                        title: "已保存到手机相册，\n快分享到朋友圈吧。",
                                        icon: "none",
                                        duration: 2e3
                                    });
                                }
                            });
                        }
                    });
                } else wx.showToast({
                    title: e.data.message,
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    afterRelease: function(e) {
        var o = this;
        e = this.data.userid;
        wx.showLoading({
            title: "加载中……"
        }), app.request({
            url: "https://www.compass-kids.com/Vbook/User/shareSuccessAction",
            data: {
                token: e,
                result: 1
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(e) {
                wx.hideLoading(), 200 == e.statusCode ? (o.setData({
                    isGold: !0
                }), o.innerAudioContext = wx.createInnerAudioContext(), o.innerAudioContext.autoplay = !0, 
                o.innerAudioContext.src = "https://www.compass-kids.com/huiben/material/end.mp3", wx.showToast({
                    title: "打卡成功，并获得10个金币",
                    icon: "success",
                    duration: 2e3
                })) : wx.showToast({
                    title: e.data.error,
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    addGold: function() {
        var e = this, o = this.data.userid, t = this.data.user_power;
        if (2 & t) var a = 10; else a = 5;
        app.request({
            url: "https://www.compass-kids.com/Vbook/User/GoldCoinChangeAction",
            data: {
                ctype: 14,
                token: o,
                cgc: a
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(o) {
                if (200 == o.statusCode) {
                    e.innerAudioContext = wx.createInnerAudioContext(), e.innerAudioContext.autoplay = !0, 
                    e.innerAudioContext.src = "https://www.compass-kids.com/huiben/material/end.mp3", e.setData({
                        isSuccess: !1,
                        isGold: !0
                    });
                    var s = "";
                    2 & t && (s = "VIP金币翻倍，"), s += "获得" + a + "金币", wx.showToast({
                        title: s,
                        icon: "none",
                        duration: 2e3
                    });
                } else wx.showToast({
                    title: o.data.error,
                    icon: "none",
                    duration: 3e3
                });
            }
        });
    },
    getScoreStyle: function(e) {
        var o = [];
        if (e >= 60) var t = "green"; else t = "red";
        return o.wordscolor = t, o;
    }
});