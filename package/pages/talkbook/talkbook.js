// require("../../utils/weChat.js");

var t = require("../../../utils/qiniuUploader.js"),
    e = require("../../../utils/weDownloadFile.js"),
    o = getApp();

const app = getApp()
Page({
    data: {
        addPrereviewLockAPI: "https://www.compass-kids.com/Vapp/Prereview/addPrereviewLock",
        indicatorDots: !1,
        autoplay: !1,
        duration: 1e3,
        diplayend: !1,
        autosrc: "/static/auto.png",
        btnstopsrc: "/static/dialogaudio-left.png",
        btnrecordsrc: "/static/recordbook-read.png",
        btnrecordtext: "点击配音",
        btnplaybacksrc: "/static/dialogaudio-right.png",
        isplayback: !1,
        flagOriginalSound: !1,
        recording: !1,
        flagSoundRecording: !1,
        talkbookTipAudioFlg: !1,
        hintSound: !1,
        swiperHeight: 300,
        pageShowHeight: 300,
        loadEndFlag: !1,
        isReleaseSuccess: !1,
        isgolds: !1,
        ispunch: !1,
        buttunisgray: !0,
        AlreadyObtainedShare: !1,
        isUploading: !1,
        attribute: "",
        isActivityUser: "",
        endImage: "https://www.compass-kids.com/huiben/material/record-end.png",
        animationData: {},
        end_word_image: "https://www.compass-kids.com/huiben/material/record-end-word.png",
        hintSoundsrc: "https://www.compass-kids.com/huiben/material/record-start.mp3",
        downloadFileArr: [],
        downloadProgress: 0,
        isdownload: !1,
        current: 0,
        cannext: !1,
        talkbookTipAudio: "https://cloud.nicekid.com/descriptionf.mp3"
    },
    onRecordOver(event) {
        this.setData({
            tempFilePath: event.detail.tempFilePath,
            isplayback: true
        })
    },
    onLoad: function (t) {
        if (!Object.keys(t).length) {
            t = {
                "index": "5",
                "lessontype": "2",
                "lessonno": "21",
                "classtype": "2",
                "classlevel": "2",
                "lessonid": "280705",
                "version": "1",
                "bookid": "1593"
            }
        }
        var e = t.bookid,
            a = t.lessonno,
            i = t.lessontype,
            n = t.classtype,
            s = t.classlevel,
            r = parseInt(t.index),
            d = t.lessonid,
            c = t.version,
            l = o.globalData.isIphonex,
            u = wx.getStorageSync("zread_userid") ? wx.getStorageSync("zread_userid") : "";
        if (app.globalData.token || []) {
            this.setData({
                    bookid: e,
                    lessonno: a,
                    lessontype: i,
                    classtype: n,
                    classlevel: s,
                    lock: r,
                    isIphonex: l,
                    token: u,
                    lessonid: d,
                    version: c,
                    buttunisgray: !0
                }), wx.setNavigationBarTitle({
                    title: "看图对话"
                }), this.innerAudioContext = wx.createInnerAudioContext(), this.innerAudioContext.autoplay = !0,
                this.innerAudioContext.obeyMuteSwitch = !1, this.hintinnerAudioContext = wx.createInnerAudioContext(),
                this.playbackinnerAudioContext = wx.createInnerAudioContext(), this.playbackinnerAudioContext.autoplay = !0,
                this.playbackinnerAudioContext.obeyMuteSwitch = !1, this.playbackAction(), this.recorderManager = wx.getRecorderManager(),
                this.recordAction();
        } else wx.navigateTo({

        });
    },
    onShow: function () {
        var o = this,
            a = this.data.bookid;
        this.data.userid, app.globalData.token;
        this.current = 0, app.request({
            url: "https://www.compass-kids.com/Vapp/Book/getBookSource",
            data: {
                bookid: a
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (t) {
                if (200 == t.statusCode) {
                    for (var a = t.data.source, i = a.length, n = t.data.book_info, s = t.data.user_img, r = a[0].pagetext, d = r.length, c = [], l = 0; l < a.length; l++) c.push(a[l].pageaudio),
                        c.push(a[l].pageimg);
                    e.weDownloadFile(c, n.id, function () {
                        o.setData({
                            isdownload: !0
                        });
                    }, function () {
                        var t = o.data.downloadFileArr;
                        t.push(1);
                        var e = Math.floor(t.length / c.length * 100);
                        o.setData({
                            downloadFileArr: t,
                            downloadProgress: e
                        });
                        var i = wx.getFileSystemManager();
                        if (t.length == c.length) {
                            try {
                                var s = i.readFileSync("".concat(wx.env.USER_DATA_PATH, "/book/book") + n.id + "_err.txt");
                            } catch (t) {
                                try {
                                    i.writeFileSync("".concat(wx.env.USER_DATA_PATH, "/book/book") + n.id + ".txt", "1", "utf-8");
                                } catch (t) {
                                    console.log(t);
                                }
                                for (var r = 0; r < a.length; r++) a[r].pageimgOriginal = a[r].pageimg, a[r].pageaudio = wx.env.USER_DATA_PATH + "/book/book" + n.id + "_" + (2 * r + 1) + ".mp3",
                                    a[r].pageimg = wx.env.USER_DATA_PATH + "/book/book" + n.id + "_" + (2 * r + 2) + ".jpg";
                            }
                            if (s) {
                                for (r = 0; r < a.length; r++) a[r].pageimgOriginal = a[r].pageimg;
                                try {
                                    i.rmdirSync("".concat(wx.env.USER_DATA_PATH, "/book"), !0);
                                } catch (t) {
                                    console.log(t);
                                }
                            }
                            setTimeout(function () {
                                o.setData({
                                    downloadFinish: !0,
                                    isdownload: !1,
                                    pagelist: a
                                }, function () {
                                    o.data.classlevel;
                                    o.addOpus(), o.audioAction();
                                    o.swiperChange()
                                });
                            }, 1e3);
                        }
                    }, function () {
                        for (var t = 0; t < a.length; t++) a[t].pageimgOriginal = a[t].pageimg, a[t].pageaudio = wx.env.USER_DATA_PATH + "/book/book" + n.id + "_" + (2 * t + 1) + ".mp3",
                            a[t].pageimg = wx.env.USER_DATA_PATH + "/book/book" + n.id + "_" + (2 * t + 2) + ".jpg";
                        console.log(a), o.setData({
                            downloadFinish: !0,
                            pagelist: a
                        }, function () {
                            o.data.classlevel;
                            o.addOpus(), o.audioAction();
                            o.swiperChange()
                        });
                    }, function () {
                        var t = o.data.downloadFileArr;
                        t.push(1);
                        var e = Math.floor(t.length / c.length * 100);
                        o.setData({
                            downloadFileArr: t,
                            downloadProgress: e
                        });
                        var i = wx.getFileSystemManager();
                        if (t.length == c.length) {
                            for (var n = 0; n < a.length; n++) a[n].pageimgOriginal = a[n].pageimg;
                            try {
                                i.rmdirSync("".concat(wx.env.USER_DATA_PATH, "/book"), !0);
                            } catch (t) {
                                console.log(t);
                            }
                            setTimeout(function () {
                                o.setData({
                                    downloadFinish: !0,
                                    isdownload: !1,
                                    pagelist: a
                                }, function () {
                                    o.data.classlevel;
                                    o.addOpus(), o.audioAction();
                                    o.swiperChange()
                                });
                            }, 1e3);
                        }
                    }), o.getUserInfo(), o.setData({
                        user_img: s,
                        bookinfo: n,
                        current_text: r,
                        current_text_length: d,
                        pagelength: i,
                        currentPage: 1
                    });
                } else wx.showToast({
                    title: t.data.error,
                    icon: "none",
                    duration: 2e3
                });
            }
        }), t.init({
            region: "ECN",
            uptokenURL: "https://www.compass-kids.com/Api/Qiniu/getUploadToken98kid",
            domain: "https://cloud.nicekid.com",
            shouldUseQiniuFileName: !0
        });
    },
    onReady: function () {
        wx.getSetting({
            success: function (t) {
                t.authSetting["scope.record"] || wx.authorize({
                    scope: "scope.record",
                    fail: function (t) {}
                });
            }
        });
    },
    imageLoad: function (t) {
        var e = wx.getSystemInfoSync(),
            o = e.windowWidth,
            a = e.windowHeight,
            i = a / o,
            n = t.detail.width;
        n < (c = t.detail.height) && o < a && (n *= 1 - (1.608 - i), c *= 1 - (1.608 - i));
        var s = n / c,
            r = e.windowWidth / 750,
            d = this.data.pagelist[0].pagetext;
        console.log(r), n > 500 * r && (d.length > 170 ? n = 400 * r : (n = 500 * r, console.log(n)));
        var c = n / s,
            l = this.data.pageShowHeight,
            u = (l = (a - 270 * r) / r, (a - 280 * r) / r),
            g = (u * r - c - 25) / r;
        u < 500 * r && d.length < 80 && (l = 500 * r), g < 100 && (g = (u * r - (c = (n = 460 * r) / s) - 25) / r),
            this.setData({
                swiperHeight: u,
                pximgwidth: n,
                pximgheight: c,
                pageShowHeight: l,
                textHeight: g
            });
    },
    onHide: function () {
        this.innerAudioContext && this.innerAudioContext.stop(), this.playbackinnerAudioContext && this.playbackinnerAudioContext.stop(),
            this.recorderManager && this.talkbookTipAudioContext && this.talkbookTipAudioContext.stop();
    },
    onUnload: function () {
        var t = wx.getFileSystemManager(),
            e = wx.env.USER_DATA_PATH + "/book";
        try {
            t.rmdirSync(e, !0);
        } catch (t) {
            console.log(t);
        }
        this.innerAudioContext && this.innerAudioContext.destroy(), this.playbackinnerAudioContext && this.playbackinnerAudioContext.destroy(), this.talkbookTipAudioContext && this.talkbookTipAudioContext.destroy();
    },
    swiperBtnChange: function () {
        0 != this.data.cannext && this.setData({
            current: this.current + 1
        });
    },
    swiperChange: function (t) {
        if (!t) {
            t = {
                "type": "change",
                "target": {
                    "id": "",
                    "offsetLeft": 0,
                    "offsetTop": 0,
                    "dataset": {}
                },
                "currentTarget": {
                    "id": "",
                    "offsetLeft": 0,
                    "offsetTop": 0,
                    "dataset": {}
                },
                "mark": {},
                "detail": {
                    "current": 0,
                    "currentItemId": "",
                    "source": "touch"
                },
                "mut": false,
                "_userTap": false
            }
        }
        var e = this;
        this.data.classlevel;
        this.current = t.detail.current, this.setData({
            current: this.current
        });
        var o = this.data.recording,
            a = this.data.pagelength;
        this.data.flagSoundRecording && this.playbackinnerAudioContext.stop(), this.innerAudioContext.stop(),
            setTimeout(function () {
                if (e.current < a && !o) {
                    var t = e.data.pagelist[e.current].pageaudio;
                    e.innerAudioContext.src = t, e.innerAudioContext.play();
                }
            }, 100);
        var i = this.data.pagelist;
        if (this.current < this.data.pagelength && !i[this.current].tempFilePath) var n = !1;
        else n = !0;
        var s = "",
            r = 0;
        this.current < this.data.pagelength ? r = (s = i[this.current].pagetext).length : this.animationfinish(),
            this.setData({
                buttunisgray: !0,
                current_text: s,
                current_text_length: r,
                isplayback: n,
                currentPage: this.current + 1,
                flagOriginalSound: !0,
                btnplaybacktext: "我的",
                haveScore: !1,
                star_image_now: "",
                nextokbgc: "#e0e0e0",
                cannext: !1
            });
    },
    animationfinish: function (t) {
        var e = this,
            o = this.data.pagelength,
            a = this.data.pagelist;
        if (this.current >= o) {
            for (var i = 0, n = 0, s = "看图对话结束，赶快生成你的作品吧", r = 0; r < a.length; r++) null != a[r].score && (i += parseInt(a[r].score),
                n++), "" != a[r].tempFilePath && void 0 !== a[r].tempFilePath || (!1, s = "还有未录制的页面哦");

            s = "看图对话结束，赶快生成你的作品吧"

            var d = 0 != n && 0 != i ? Math.ceil(i / n) : 1,
                c = this.getScoreStyle(d, !0);
            this.setData({
                end_score: d,
                isCompletedText: s,
                end_star: c.end_star
            });
            var l = this.data.bookid;
            app.request({
                url: "https://www.compass-kids.com/Vbook/Book/getRcordData",
                data: {
                    score: d,
                    bookid: l
                },
                header: {
                    "content-type": "application/json",
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                method: "POST",
                success: function (t) {
                    if (console.log(t.data), 200 == t.statusCode) {
                        var o = t.data.book_info,
                            a = t.data.percent;
                        console.log(t.data), e.setData({
                            book_info: o,
                            percent: a
                        });
                    }
                }
            }), this.animation = wx.createAnimation({
                duration: 1e3,
                timingFunction: "ease"
            }), this.animation.scale(1.1, 1.1).step(), this.setData({
                animationData: this.animation.export()
            }), setTimeout(function () {
                e.animation.scale(1, 1).step(), e.setData({
                    animationData: e.animation.export()
                });
            }, 1e3);
        }
    },
    audioController: function () {
        // debugger
        var t = this.data.flagOriginalSound,
            e = this.data.recording,
            o = this.data.flagSoundRecording,
            a = this.data.talkbookTipAudioFlg;
        console.log(t), console.log(e), console.log(o), console.log(a), e ? wx.showToast({
            title: "正在录音中……",
            icon: "none",
            duration: 800
        }) : a ? this.talkbookTipAudioContext.stop() : t ? this.innerAudioContext.pause() : (o && this.playbackinnerAudioContext.stop(),
            this.innerAudioContext.startTime = 0, this.innerAudioContext.play());
    },
    audioAction: function () {
        // debugger
        var t = this,
            e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            o = this.data.btnstopsrc,
            a = this.data.flagOriginalSound;
        this.innerAudioContext.stop(), this.innerAudioContext.src = e, this.innerAudioContext.onPlay(function () {
            o = "/static/dialogaudio-left.gif", a = !0, t.setData({
                flagOriginalSound: a,
                btnstopsrc: o,
                buttunisgray: !1
            });
        }), this.innerAudioContext.onEnded(function () {
            o = "/static/dialogaudio-left.png", a = !1, t.setData({
                flagOriginalSound: a,
                btnstopsrc: o,
                isgolds: !1
            });
        }), this.innerAudioContext.onPause(function () {
            o = "/static/dialogaudio-left.png", a = !1, t.setData({
                flagOriginalSound: a,
                btnstopsrc: o,
                isgolds: !1
            });
        }), this.innerAudioContext.onStop(function () {
            o = "/static/dialogaudio-left.png", a = !1, t.setData({
                flagOriginalSound: a,
                btnstopsrc: o,
                isgolds: !1
            });
        }), this.innerAudioContext.onWaiting(function () {}), this.innerAudioContext.onError(function (t) {});
    },
    recordController: function () {
        var t = this,
            e = this.data.recording,
            o = this.data.flagSoundRecording,
            a = this.data.btnrecordtext,
            i = this.data.btnrecordsrc;
        if (e = this.data.recording) a = "点击配音", i = "/static/recordbook-read.png",
            e = !1, this.setData({
                recording: e,
                btnrecordtext: a,
                btnrecordsrc: i
            }), this.recorderManager.stop();
        else {
            o && this.playbackinnerAudioContext.stop();
            var n = {
                duration: 6e4,
                sampleRate: 44100,
                numberOfChannels: 1,
                encodeBitRate: 192e3,
                format: "mp3",
                frameSize: 50
            };
            setTimeout(function () {
                t.recorderManager.start(n), a = "结束配音", i = "/static/record-stop-white.png",
                    e = !0, t.setData({
                        recording: e,
                        btnrecordtext: a,
                        btnrecordsrc: i
                    });
            }, 50);
        }
    },
    recordAction: function () {
        var t = this,
            e = this,
            o = this.data.btnrecordtext,
            a = this.data.btnrecordsrc,
            i = this.data.recording,
            n = this.data.isplayback;
        this.recorderManager.onStart(function () {}), this.recorderManager.onStop(function (s) {
            var r = t.data.pagelist,
                d = t.current ? t.current : 0;
            r[d].id;
            r[d].tempFilePath = s.tempFilePath, console.log(s.tempFilePath);
            var c = e.data.bookid,
                l = e.data.userid,
                u = e.data.opusid;
            e.scoreAction(r[d].tempFilePath, c, l, u, d), o = "点击配音", a = "/static/recordbook-read.png",
                i = !1, n = !0, t.setData({
                    recording: i,
                    pagelist: r,
                    btnrecordtext: o,
                    btnrecordsrc: a,
                    isplayback: n
                });
        }), this.recorderManager.onPause(function () {
            o = "点击配音", a = "/static/recordbook-read.png", i = !1, t.setData({
                btnrecordtext: o,
                btnrecordsrc: a,
                recording: !1
            });
        }), this.recorderManager.onFrameRecorded(function (t) {});
    },
    playbackController: function () {
        var t = this.data.pagelist,
            e = this.current ? this.current : 0,
            o = (t[e].id, this.data.flagOriginalSound),
            a = (this.data.recording,
                this.data.flagSoundRecording),
            i = t[e].tempFilePath;
        void 0 !== i && (a ? this.playbackinnerAudioContext.pause() : (o && this.innerAudioContext.stop(),
            this.playbackAction(i)));
    },
    playbackAction: function (t) {
        var e = this,
            o = this.playbackinnerAudioContext.src,
            a = this.data.btnplaybacksrc,
            i = this.data.flagSoundRecording;
        this.playbackinnerAudioContext.stop(), this.playbackinnerAudioContext.src = t, console.log(t),
            o == t && this.playbackinnerAudioContext.play(), this.playbackinnerAudioContext.onPlay(function () {
                a = "/static/dialogaudio-right.gif", i = !0, e.setData({
                    flagSoundRecording: i,
                    btnplaybacksrc: a
                });
            }), this.playbackinnerAudioContext.onEnded(function () {
                a = "/static/dialogaudio-right.png", i = !1, e.setData({
                    flagSoundRecording: i,
                    btnplaybacksrc: a
                });
            }), this.playbackinnerAudioContext.onPause(function () {
                a = "/static/dialogaudio-right.png", i = !1, e.setData({
                    flagSoundRecording: i,
                    btnplaybacksrc: a
                });
            }), this.playbackinnerAudioContext.onStop(function () {
                a = "/static/dialogaudio-right.png", i = !1, e.setData({
                    flagSoundRecording: i,
                    btnplaybacksrc: a
                });
            }), this.playbackinnerAudioContext.onWaiting(function () {}), this.playbackinnerAudioContext.onError(function (t) {});
    },
    HintAction: function (t) {
        var e = this,
            o = this.hintinnerAudioContext.src;
        this.hintinnerAudioContext.src = t;
        this.current && this.current, this.data.pagelist;
        o == t && this.hintinnerAudioContext.play(), this.setData({
                hintSound: !0
            }), this.hintinnerAudioContext.autoplay = !0, this.hintinnerAudioContext.obeyMuteSwitch = !1,
            this.hintinnerAudioContext.onPlay(function () {}), this.hintinnerAudioContext.onEnded(function () {
                e.data.recording;
                e.setData({
                    buttunisgray: !1
                });
            }), this.hintinnerAudioContext.onStop(function () {
                console.log("notify onStop");
            }), this.hintinnerAudioContext.onWaiting(function () {
                console.log("notify onWaiting");
            }), this.hintinnerAudioContext.onError(function (t) {
                console.log("notify onError");
            });
    },
    addOpus: function () {
        var t = this,
            e = this.data.bookid,
            o = this.data.userid,
            a = app.globalData.token;
        this.data.classlevel;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Book/addOpusAction",
            data: {
                bookid: e,
                token: o,
                sid: a
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (e) {
                if (200 == e.statusCode) {
                    var o = e.data.id,
                        a = e.data.pagelist,
                        i = t.data.pagelist;
                    if (a.length > 0) {
                        for (var n = 0; n < i.length; n++)
                            for (var s = 0; s < a.length; s++)
                                if (a[s].page == i[n].page && void 0 !== a[s].pageaudio) {
                                    i[n].tempFilePath = a[s].pageaudio, i[n].score = a[s].score;
                                    var r = t.getScoreStyle(a[s].score, !0);
                                    i[n].star_image = r.star_image;
                                } else if (s > n) break;
                        for (n = 0; n < i.length; n++)
                            if (void 0 === i[n].tempFilePath) {
                                var d = n;
                                break;
                            }
                        d = void 0 !== d ? d : i.length - 1;
                        wx.showModal({
                            title: "提示",
                            content: "有未完成的作品，是否继续完成？",
                            cancelText: "重新开始",
                            confirmText: "继续对话",
                            success: function (e) {
                                if (e.confirm) {
                                    wx.showLoading({
                                        title: "加载中……",
                                        icon: "none",
                                        mask: !0
                                    });
                                    var o = void 0 !== d ? d + 1 : i.length,
                                        a = i[d].pagetext;
                                    t.setData({
                                        current: d,
                                        currentPage: o,
                                        pagetext: a,
                                        pagelist: i
                                    });
                                    var n = i[0].pageaudio;
                                    t.audioAction(n), wx.hideLoading();
                                } else if (e.cancel) {
                                    n = i[0].pageaudio;
                                    t.audioAction(n);
                                }
                            }
                        });
                    } else {
                        if ((wx.getStorageSync("talkbookTipAudionum") ? wx.getStorageSync("talkbookTipAudionum") : 0) < 1) t.talkbookTipAudioAction();
                        else {
                            var c = i[0].pageaudio;
                            t.audioAction(c);
                        }
                    }
                    t.setData({
                        opusid: o
                    });
                } else wx.showToast({
                    title: e.data.error,
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    talkbookTipAudioAction: function () {
        var t = this,
            e = this.data.talkbookTipAudio;
        this.talkbookTipAudioContext || (this.talkbookTipAudioContext = wx.createInnerAudioContext(),
                this.talkbookTipAudioContext.onEnded(function () {
                    console.log("End!!!");
                    var e = wx.getStorageSync("talkbookTipAudionum") ? wx.getStorageSync("talkbookTipAudionum") : 0;
                    e = parseInt(e) + 1, wx.setStorageSync("talkbookTipAudionum", e);
                    var o = t.data.pagelist[0].pageaudio;
                    setTimeout(function () {
                        t.audioAction(o);
                    }, 500), t.setData({
                        talkbookTipAudioFlg: !1
                    });
                }), this.talkbookTipAudioContext.onStop(function () {
                    console.log("Stop!!!");
                    var e = wx.getStorageSync("talkbookTipAudionum") ? wx.getStorageSync("talkbookTipAudionum") : 0;
                    e = parseInt(e) + 1, wx.setStorageSync("talkbookTipAudionum", e);
                    var o = t.data.pagelist[0].pageaudio;
                    setTimeout(function () {
                        t.audioAction(o);
                    }, 500), t.setData({
                        talkbookTipAudioFlg: !1
                    });
                })), this.talkbookTipAudioContext.src = e, this.talkbookTipAudioContext.play(),
            this.setData({
                talkbookTipAudioFlg: !0
            });
    },
    releaseActionNew: function () {
        for (var t, e = this, o = (this.data.userid, !0), a = this.data.pagelength, i = this.data.pagelist, n = "", s = 0, r = 0; r < a; r++) "" != i[r].tempFilePath && void 0 !== i[r].tempFilePath || (o = !1,
            n += "第" + i[r].page + "页，"), null != i[r].score && (s += parseInt(i[r].score));
        // if (t = Math.ceil(s / a), 0 == o) return n = n.substr(0, n.length - 1), wx.showToast({
        //     title: "还没有完成录制，不能发布~" + n,
        //     icon: "none",
        //     duration: 1500
        // }), !1;
        var d = this.data.opusid;
        wx.showLoading({
            title: "上传中……"
        }), app.request({
            url: "https://www.compass-kids.com/Vapp/Book/releaseOpusAction",
            data: {
                opusid: d,
                score: t
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (t) {
                wx.hideLoading()
                // if (console.log(t.data), 200 == t.statusCode) {
                if (true) {
                    e.setData({
                        isReleaseSuccess: !0
                    });
                    var o = e.data.bookid,
                        a = e.data.lessonno,
                        i = e.data.lessontype,
                        n = e.data.classtype,
                        s = e.data.classlevel,
                        r = e.data.version,
                        d = e.data.lock,
                        c = e.data.lessonid,
                        l = app.globalData.token,
                        u = e.data.addPrereviewLockAPI;
                    app.request({
                        url: u,
                        data: {
                            token: l,
                            lessonno: a,
                            classtype: n,
                            level: s,
                            type: i,
                            lessonid: c,
                            lock: d + 1
                        },
                        success: function (t) {
                            console.log("过关记录保存完毕，可以进行下一关。");
                            var e = app.globalData.token,
                                l = wx.getStorageSync("partList")[d + 1].type;
                            console.log(l), 7 == l ? wx.redirectTo({
                                url: "/package/pages/prereviewexamend/prereviewexamend?lessonno=" + a + "&classtype=" + n + "&classlevel=" + s + "&lessontype=" + i + "&sessionid=" + e + "&lessonid=" + c + "&version=" + r
                            }) : wx.redirectTo({
                                url: "/package/pages/prereviewexamend/prereviewexamend?bookid=" + o + "&lock=" + d + "&lessontype=" + i + "&lessonno=" + a + "&classlevel=" + s + "&lessonid=" + c + "&classtype=" + n + "&version=" + r + "&curpart=talkbook"
                            });
                        }
                    });
                } else wx.hideLoading(), wx.showToast({
                    title: t.data.error,
                    icon: "none",
                    duration: 1500
                });
            },
            fail() {
                wx.hideLoading()
            }
        });
    },
    closepopup: function () {
        this.setData({
            showScore: !1
        });
    },
    punch: function () {
        this.setData({
            ispunch: !0
        });
    },
    onShareAppMessage: function (t) {
        var e = this.data.isReleaseSuccess;
        return t.from, {
            success: function (o) {
                wx.showShareMenu({
                    withShareTicket: !0
                }), e ? wx.showToast({
                    title: t.data.error,
                    icon: "none",
                    duration: 3e3
                }) : wx.showToast({
                    title: "发布以后分享的作品才可以正常播放哦……",
                    icon: "none",
                    duration: 3e3
                });
            },
            fail: function (t) {
                e ? wx.showToast({
                    title: "分享失败",
                    icon: "none",
                    duration: 2e3
                }) : wx.showToast({
                    title: "发布以后分享的作品才可以正常播放哦……",
                    icon: "none",
                    duration: 3e3
                });
            }
        };
    },
    uploadRadio: function (e, o, a, i, n) {
        var s = this,
            r = this,
            d = (this.data.pagelist, this.data.pagelength, e),
            c = n;
        console.log("七牛云上传音频地址：" + e), t.upload(d, function (t) {
            console.log("七牛云上传成功，音频地址：" + t.fileUrl);
            var e = t.fileUrl;
            s.updateAudioUrl(e, i, c);
        }, function (t) {
            wx.hideLoading();
        }, null, function (t) {
            console.log("上传进度", t.progress), console.log("已经上传的数据长度", t.totalBytesSent), console.log("预期需要上传的数据总长度", t.totalBytesExpectedToSend);
        }, function (t) {
            return r.setData({
                cancelTask: t
            });
        });
    },
    delOpus: function (t) {
        app.request({
            url: "https://www.compass-kids.com/Vapp/Book/delOpusAction",
            data: {
                opusid: t
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (t) {}
        });
    },
    scoreAction: function (t, e, o, a, i) {
        var n = this,
            s = (e = e, o = o, a = a, this.data.pagelist);
        i = i, this.current && this.current;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Book/addSourceScore",
            data: {
                page: s[i].page,
                pageimg: s[i].pageimgOriginal,
                pageaudio: t,
                pagetext: s[i].pagetext,
                opusid: a
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (t) {
                200 == t.statusCode ? (console.log("数据插入数据库成功"), n.uploadRadio(s[i].tempFilePath, e, o, a, i),
                    n.setData({
                        pagelist: s
                    })) : wx.showToast({
                    title: t.data.message,
                    icon: "none",
                    duration: 2e3
                });
            },
            fail: function () {
                wx.hideLoading();
            }
        });
    },
    updateAudioUrl: function (t, e, o) {
        var a = this,
            i = this.data.pagelist;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Book/updateAudioUrl",
            data: {
                audioUrl: t,
                opusid: e,
                page: i[o].page
            },
            success: function (n) {
                console.log(t), console.log(e), console.log(i[o].page), console.log("更新音频地址返回"),
                    200 == n.statusCode ? (console.log("音频地址更新成功"), a.setData({
                        nextokbgc: "#07d",
                        cannext: !0
                    })) : console.log("音频地址更新失败"), wx.hideLoading();
            },
            fail: function () {
                wx.hideLoading();
            }
        });
    },
    getUserInfo: function () {
        var t = app.globalData.token,
            e = this;
        app.request({
            url: "https://www.compass-kids.com/Vapp/User/getUserInfoNew",
            data: {
                id: t
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (t) {
                e.setData({
                    // usernickname: t.data.nickname,
                    // usernkphoto: t.data.photo
                });
            }
        });
    },
    getScoreStyle: function (t) {
        var e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            o = this,
            a = [];
        return t < 60 ? (a.word = "try again", a.audio_src = this.data.wrong_audio, a.star_image = this.data.star_image_0,
            a.end_star = this.data.end_star_0, a.now_star = this.data.end_star_0) : t >= 60 && t < 80 ? (a.word = "good",
            a.audio_src = this.data.good_audio, a.star_image = this.data.star_image_1, a.end_star = this.data.end_star_1,
            a.now_star = this.data.end_star_1) : t >= 80 && t < 90 ? (a.word = "great", a.audio_src = this.data.great_audio,
            a.star_image = this.data.star_image_2, a.end_star = this.data.end_star_2, a.now_star = this.data.end_star_2) : t >= 90 && t < 100 ? (a.word = "excellent",
            a.audio_src = this.data.excellent_audio, a.star_image = this.data.star_image_3,
            a.end_star = this.data.end_star_3, a.now_star = this.data.end_star_3) : 100 == t && (a.word = "unbelieveable",
            a.audio_src = this.data.unbelieveable_audio, a.star_image = this.data.star_image_3,
            a.end_star = this.data.end_star_3, a.now_star = this.data.end_star_3), 0 == e && (this.HintAction(a.audio_src),
            this.setData({
                style_word: a.word,
                now_score: t,
                now_star: a.now_star,
                showScore: !0,
                btnplaybacktext: t,
                star_image_now: a.star_image,
                end_star_now: a.end_star,
                haveScore: !0,
                score_style: a
            }), setTimeout(function () {
                o.setData({
                    showScore: !1
                });
            }, 2e3)), a;
    },
    jumpOnePage: function (t) {
        var e = t.currentTarget.dataset.url;
        wx.navigateTo({
            url: e
        });
    }
});
