var t = require("../../../utils/qiniuUploader.js"),
    e = require("../../../utils/weDownloadFile.js"),
    a = require("../../../utils/log.js"),
    o = getApp(),
    n = !1;

const app = getApp()
Page({
    data: {
        addPrereviewLockAPI: "https://www.compass-kids.com/Vapp/Prereview/addPrereviewLock",
        indicatorDots: !1,
        autoplay: !1,
        duration: 1e3,
        diplayend: !1,
        autosrc: "/static/auto.png",
        btnstopsrc: "/static/listenbook-stop.png",
        btnstoptext: "原声",
        btnrecordsrc: "/static/recordbook-read.png",
        btnrecordtext: "点击配音",
        btnplaybacksrc: "/static/recordbook-playback.png",
        btnplaybacktext: "我的",
        isplayback: !1,
        flagOriginalSound: !0,
        recording: !1,
        flagSoundRecording: !1,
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
        vipTipsImage: "https://www.compass-kids.com/huiben/material/record-vip-tips-image.png?v=1.0",
        good_audio: "/static/1_good.mp3",
        amazing_audio: "/static/2_amazing.mp3",
        great_audio: "/static/3_great.mp3",
        excellent_audio: "/static/4_excellent.mp3",
        unbelieveable_audio: "/static/5_unbelieveable.mp3",
        wrong_audio: "/static/wrong.mp3",
        star_image_0: "https://www.compass-kids.com/huiben/material/xingxing-0.png",
        star_image_1: "https://www.compass-kids.com/huiben/material/xingxing-1.png",
        star_image_2: "https://www.compass-kids.com/huiben/material/xingxing-2.png",
        star_image_3: "https://www.compass-kids.com/huiben/material/xingxing-3.png",
        star_image_now: "",
        scoreImage: "https://www.compass-kids.com/huiben/material/record-score-back.png?v=2.0",
        showScore: !1,
        haveScore: !1,
        animationData: {},
        end_star_0: "https://www.compass-kids.com/huiben/material/record-star-0.png?v=2.0",
        end_star_1: "https://www.compass-kids.com/huiben/material/record-star-1.png?v=2.0",
        end_star_2: "https://www.compass-kids.com/huiben/material/record-star-2.png?v=2.0",
        end_star_3: "https://www.compass-kids.com/huiben/material/record-star-3.png?v=2.0",
        end_word_image: "https://www.compass-kids.com/huiben/material/record-end-word.png",
        hintSoundsrc: "https://www.compass-kids.com/huiben/material/record-start.mp3",
        downloadFileArr: [],
        downloadProgress: 0,
        isdownload: !1,
        current: 0,
        cannext: !1,
        recordingchange: !1,
        swiperMove: "",
        tempFilePath: undefined
    },
    onRecordOver(event) {
        this.setData({
            tempFilePath: event.detail.tempFilePath,
            recording: false
        })
    },
    onRecordStart() {
        this.innerAudioContext && this.innerAudioContext.stop()
        this.playbackinnerAudioContext && this.playbackinnerAudioContext.stop()
        this.hintinnerAudioContext && this.hintinnerAudioContext.stop()
        this.setData({
            recording: true,
            flagOriginalSound: false,
            flagSoundRecording: false
        })
    },
    onRecordStop() {
        this.setData({
            recording: false
        })
    },
    showAudioBusyTip() {
        wx.showToast({
            title: this.data.flagOriginalSound || this.data.flagSoundRecording ? "请先停止播放" : "请稍候再录音",
            icon: "none"
        })
    },
    onLoad: function (t) {
        // debugger
        if (!Object.keys(t).length) {
            t = {
                "index": "4",
                "lessontype": "2",
                "lessonno": "14",
                "classtype": "2",
                "classlevel": "3",
                "lessonid": "347640",
                "version": "1",
                "bookid": "1469"
            }
        }
        var e = t.bookid,
            a = t.lessonno,
            n = t.lessontype,
            i = t.classtype,
            s = t.classlevel,
            r = parseInt(t.index),
            d = t.lessonid,
            c = o.globalData.isIphonex,
            l = t.version,
            u = wx.getStorageSync("zread_userid") ? wx.getStorageSync("zread_userid") : "";
        app.globalData.token || [] ? (this.setData({
                bookid: e,
                lessonno: a,
                lessontype: n,
                classtype: i,
                classlevel: s,
                lock: r,
                token: u,
                lessonid: d,
                isIphonex: c,
                version: l
            }), 1 == n ? wx.setNavigationBarTitle({
                title: "词汇跟读"
            }) : wx.setNavigationBarTitle({
                title: "录绘本"
            }), this.innerAudioContext = wx.createInnerAudioContext(), this.innerAudioContext.autoplay = !0,
            this.innerAudioContext.obeyMuteSwitch = !1, this.hintinnerAudioContext = wx.createInnerAudioContext(),
            this.playbackinnerAudioContext = wx.createInnerAudioContext(), this.playbackinnerAudioContext.autoplay = !0,
            this.playbackinnerAudioContext.obeyMuteSwitch = !1, this.playbackAction()) : wx.navigateTo({

        });
    },
    onShow: function () {
        var a = this,
            o = this.data.bookid,
            n = app.globalData.token;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Book/getBookSource",
            data: {
                bookid: o,
                sid: n
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (t) {
                // debugger
                if (200 == t.statusCode) {
                    var o = t.data.source,
                        n = o.length,
                        i = t.data.book_info,
                        s = t.data.timeout,
                        r = t.data.rateLevel,
                        d = t.data.rateLevelTwo,
                        c = t.data.rateScale,
                        l = t.data.rateScaleTwo,
                        u = t.data.rateScaleFinal,
                        g = t.data.recflg;
                    a.setData({
                        timeout: s,
                        rateLevel: r,
                        rateLevelTwo: d,
                        rateScale: c,
                        rateScaleTwo: l,
                        rateScaleFinal: u,
                        recflg: g
                    });
                    for (var h = o[0].pagetext, p = h.length, w = [], x = 0; x < o.length; x++) w.push(o[x].pageaudio),
                        w.push(o[x].pageimg);
                    console.log(w), e.weDownloadFile(w, i.id,
                        function () {
                            console.log("weDownloadFile start!!!!!!");
                            a.setData({
                                isdownload: !0
                            });
                        },
                        function () {
                            console.log("weDownloadFile success!!!!!!"), console.log("1");
                            var t = a.data.downloadFileArr;
                            t.push(1);
                            var e = Math.floor(t.length / w.length * 100);
                            a.setData({
                                downloadFileArr: t,
                                downloadProgress: e
                            });
                            var n = wx.getFileSystemManager();
                            if (t.length == w.length) {
                                try {
                                    var s = n.readFileSync("".concat(wx.env.USER_DATA_PATH, "/book/book") + i.id + "_err.txt");
                                } catch (t) {
                                    try {
                                        n.writeFileSync("".concat(wx.env.USER_DATA_PATH, "/book/book") + i.id + ".txt", "1", "utf-8");
                                    } catch (t) {
                                        console.log(t);
                                    }
                                    for (var r = 0; r < o.length; r++) o[r].pageimgOriginal = o[r].pageimg, o[r].pageaudio = wx.env.USER_DATA_PATH + "/book/book" + i.id + "_" + (2 * r + 1) + ".mp3",
                                        o[r].pageimg = wx.env.USER_DATA_PATH + "/book/book" + i.id + "_" + (2 * r + 2) + ".jpg";
                                }
                                if (s) {
                                    for (r = 0; r < o.length; r++) o[r].pageimgOriginal = o[r].pageimg;
                                    try {
                                        n.rmdirSync("".concat(wx.env.USER_DATA_PATH, "/book"), !0);
                                    } catch (t) {
                                        console.log(t);
                                    }
                                }
                                setTimeout(function () {
                                    a.setData({
                                        downloadFinish: !0,
                                        isdownload: !1,
                                        pagelist: o
                                    }, function () {
                                        a.addOpus(), a.audioAction();
                                        a.swiperChange()
                                    })
                                }, 1e3);
                            }
                        },
                        function () {
                            console.log("weDownloadFile callback!!!!!!");
                            for (var t = 0; t < o.length; t++) o[t].pageimgOriginal = o[t].pageimg, o[t].pageaudio = wx.env.USER_DATA_PATH + "/book/book" + i.id + "_" + (2 * t + 1) + ".mp3",
                                o[t].pageimg = wx.env.USER_DATA_PATH + "/book/book" + i.id + "_" + (2 * t + 2) + ".jpg";
                            console.log(o), a.setData({
                                downloadFinish: !0,
                                pagelist: o
                            }, function () {
                                a.addOpus(), a.audioAction();
                                a.swiperChange()
                            });
                        },
                        function () {
                            console.log("weDownloadFile fail!!!!!!");
                            var t = a.data.downloadFileArr;
                            t.push(1);
                            var e = Math.floor(t.length / w.length * 100);
                            a.setData({
                                downloadFileArr: t,
                                downloadProgress: e
                            });
                            var n = wx.getFileSystemManager();
                            if (t.length == w.length) {
                                for (var i = 0; i < o.length; i++) o[i].pageimgOriginal = o[i].pageimg;
                                try {
                                    n.rmdirSync("".concat(wx.env.USER_DATA_PATH, "/book"), !0);
                                } catch (t) {
                                    console.log(t);
                                }
                                setTimeout(function () {
                                    a.setData({
                                        downloadFinish: !0,
                                        isdownload: !1,
                                        pagelist: o
                                    }, function () {
                                        a.addOpus(), a.audioAction();
                                        a.swiperChange()
                                    });
                                }, 1e3);
                            }
                        })
                    a.getUserInfo(), a.setData({
                        bookinfo: i,
                        current_text: h,
                        current_text_length: p,
                        pagelength: n,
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
        // debugger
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
            a = e.windowWidth,
            o = e.windowHeight,
            n = o / a,
            i = t.detail.width;
        i < (c = t.detail.height) && a < o && (i *= 1 - (1.608 - n), c *= 1 - (1.608 - n));
        var s = i / c,
            r = e.windowWidth / 750,
            d = this.data.pagelist[0].pagetext;
        console.log(r), i > 500 * r && (d.length > 170 ? i = 400 * r : (i = 500 * r, console.log(i)));
        var c = i / s,
            l = this.data.pageShowHeight,
            u = (l = (o - 270 * r) / r, (o - 280 * r) / r),
            g = (u * r - c - 25) / r;
        u < 500 * r && d.length < 80 && (l = 500 * r), g < 100 && (g = (u * r - (c = (i = 460 * r) / s) - 25) / r),
            this.setData({
                swiperHeight: u,
                pximgwidth: i,
                pximgheight: c,
                pageShowHeight: l,
                textHeight: g
            });
    },
    onHide: function () {
        this.innerAudioContext && this.innerAudioContext.stop(), this.playbackinnerAudioContext && this.playbackinnerAudioContext.stop()
    },
    onUnload: function () {
        var t = wx.getFileSystemManager(),
            e = wx.env.USER_DATA_PATH + "/book";
        try {
            t.rmdirSync(e, !0);
        } catch (t) {
            console.log(t);
        }
        this.innerAudioContext && this.innerAudioContext.destroy(), this.playbackinnerAudioContext && this.playbackinnerAudioContext.destroy()
    },
    swiperBtnChange: function () {
        0 != this.data.cannext && this.setData({
            current: this.data.current + 1
        });
    },
    swiperChange(t) {
        // debugger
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
        var e = this,
            a = this.data.recording,
            o = this.data.pagelength,
            n = this.data.flagSoundRecording,
            i = t.detail.current;
        this.setData({
            current: i
        }), n && this.playbackinnerAudioContext.stop(), this.innerAudioContext.stop(), setTimeout(function () {
            if (e.data.current < o && !a) {
                var t = e.data.pagelist[e.data.current].pageaudio;
                e.innerAudioContext.src = t, e.innerAudioContext.play();
            }
        }, 100);
        var s = this.data.pagelist;
        if (this.data.current < this.data.pagelength && !s[this.data.current].tempFilePath) var r = !1;
        else r = !0;
        var d = "",
            c = 0;
        if (this.data.current < this.data.pagelength ? c = (d = s[this.data.current].pagetext).length : this.animationfinish(),
            this.setData({
                buttunisgray: !this.data.recordingchange,
                current_text: d,
                current_text_length: c,
                isplayback: r,
                currentPage: this.data.current + 1,
                flagOriginalSound: !this.data.recordingchange,
                haveScore: !1,
                star_image_now: "",
                nextokbgc: "#e0e0e0",
                cannext: !1
            }), a && this.data.prepage != this.data.current) {
            console.log(this.data.current), console.log(this.data.prepage);
            var l = this.data.current - this.data.prepage;
            console.log(l), wx.showModal({
                title: "正在录音中",
                content: "停止录音后再翻页吧。",
                showCancel: !1,
                confirmText: "我知道了",
                confirmColor: "#1edd14",
                success: function (t) {
                    t.confirm && e.setData({
                        current: e.data.current - l,
                        recordingchange: !0
                    });
                }
            });
        } else this.setData({
            recordingchange: !1
        });
    },
    animationfinish: function (t) {
        var e = this,
            a = this.data.pagelength,
            o = this.data.pagelist;
        if (this.data.current >= a) {
            for (var n = 0, i = 0, s = "绘本配音结束，赶快生成你的作品吧", r = 0; r < o.length; r++) {
                null != o[r].score && (n += parseInt(o[r].score),
                    i++)
                // "" != o[r].tempFilePath && void 0 !== o[r].tempFilePath || (!1, s = "还有未录制的页面哦");
            }
            var d = 0 != i && 0 != n ? Math.ceil(n / i) : 1,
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
                        var a = t.data.book_info,
                            o = t.data.percent;
                        console.log(t.data), e.setData({
                            book_info: a,
                            percent: o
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
        var t = this.data.flagOriginalSound,
            e = this.data.recording,
            a = this.data.flagSoundRecording;
        e ? wx.showModal({
            title: "正在录音中",
            content: "停止录音后再播放原声吧。",
            showCancel: !1,
            confirmText: "我知道了",
            confirmColor: "#1edd14",
            success: function (t) {
                t.confirm;
            }
        }) : t ? this.innerAudioContext.pause() : (a && this.playbackinnerAudioContext.stop(),
            this.innerAudioContext.startTime = 0, this.innerAudioContext.play());
    },
    audioAction: function () {
        // debugger
        var t = this,
            e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            a = this.data.btnstopsrc,
            o = this.data.flagOriginalSound;
        this.innerAudioContext.stop(), this.innerAudioContext.src = e, this.innerAudioContext.onPlay(function () {
            a = "/static/listenbook-stop.png", o = !0, t.setData({
                flagOriginalSound: o,
                btnstopsrc: a,
                buttunisgray: !1
            });
        })
        // debugger
        this.innerAudioContext.onEnded(function () {
            a = "/static/listenbook-listen.png", o = !1, t.setData({
                flagOriginalSound: o,
                btnstopsrc: a,
                isgolds: !1
            });
        }), this.innerAudioContext.onPause(function () {
            a = "/static/listenbook-listen.png", o = !1, t.setData({
                flagOriginalSound: o,
                btnstopsrc: a,
                isgolds: !1
            });
        }), this.innerAudioContext.onStop(function () {
            // debugger
            a = "/static/listenbook-listen.png", o = !1, t.setData({
                flagOriginalSound: o,
                btnstopsrc: a,
                isgolds: !1
            });
        }), this.innerAudioContext.onWaiting(function () {}), this.innerAudioContext.onError(function (t) {});
    },
    recordController: function () {
        var t = this,
            e = this.data.recording,
            a = this.data.flagSoundRecording,
            o = this.data.classlevel,
            n = this.data.recflg;
        if (0 == e) {
            a && this.playbackinnerAudioContext.stop();
            var i = this.data.pagelist,
                s = this.data.current ? this.data.current : 0,
                r = 1,
                d = this.data.prepage ? this.data.prepage : s,
                c = this.data.recordcnt ? this.data.recordcnt : 1;
            if (o < this.data.rateLevel ? (r = this.data.rateScale, s == d ? (c >= 2 && (r = this.data.rateScaleTwo),
                    c += 1) : c = 1) : r = o < this.data.rateLevelTwo ? this.data.rateScale : this.data.rateScaleFinal,
                this.setData({
                    prepage: s,
                    recordcnt: c
                }), 1 == n) {
                this.recordAction();
                var l = {
                    duration: 12e4,
                    sampleRate: 44100,
                    numberOfChannels: 1,
                    encodeBitRate: 192e3,
                    format: "mp3",
                    frameSize: 50
                };
                setTimeout(function () {
                    t.recorderManager.start(l);
                }, 50);
            } else {
                var u = {
                    coreType: "en.sent.score",
                    evalTime: 12e4,
                    refText: i[s].pagetext,
                    attachAudioUrl: 1,
                    rateScale: r
                };
                setTimeout(function () {

                }, 50);
            }
        }
    },
    recordAction: function () {
        var t = this,
            e = this.data.btnrecordtext,
            a = this.data.btnrecordsrc,
            o = this.data.recording,
            n = this.data.isplayback;
        this.recorderManager.onStart(function () {
            e = "结束配音", a = "/static/record-stop-white.png", o = !0, t.setData({
                recording: o,
                btnrecordtext: e,
                btnrecordsrc: a,
                swiperMove: "preventMove"
            });
        }), this.recorderManager.onStop(function (i) {
            var s = t.data.pagelist,
                r = t.data.current ? t.data.current : 0;
            s[r].tempFilePath = i.tempFilePath, console.log(i.tempFilePath), s[r].score = 100;
            s[r].id;
            wx.hideLoading(), t.getScoreStyle(100, 2);
            var d = t.data.bookid,
                c = t.data.userid,
                l = t.data.opusid;
            t.scoreAction(i.tempFilePath, d, c, l, r, 100), t.setData({
                pagelist: s,
                nextokbgc: "#07d",
                cannext: !0
            }), e = "点击配音", a = "/static/recordbook-read.png", o = !1, n = !0, t.setData({
                recording: o,
                pagelist: s,
                btnrecordtext: e,
                btnrecordsrc: a,
                isplayback: n
            });
        }), this.recorderManager.onPause(function () {
            e = "点击配音", a = "/static/recordbook-read.png", o = !1, t.setData({
                btnrecordtext: e,
                btnrecordsrc: a,
                recording: !1
            });
        }), this.recorderManager.onFrameRecorded(function (t) {});
    },
    playbackController: function () {
        if (this.data.recording) {
            wx.showToast({
                title: "请先结束录音",
                icon: "none"
            })
            return
        }
        var t = this.data.pagelist,
            e = this.data.current ? this.data.current : 0,
            a = this.data.flagOriginalSound,
            o = this.data.flagSoundRecording,
            n = this.data.tempFilePath
        // debugger
        void 0 !== n && (o ? this.playbackinnerAudioContext.pause() : (a && this.innerAudioContext.stop(),
            this.playbackAction(n)));
    },
    playbackAction: function (t) {
        var e = this,
            a = this.playbackinnerAudioContext.src,
            o = this.data.btnplaybacksrc,
            n = this.data.flagSoundRecording;
        this.playbackinnerAudioContext.stop(), this.playbackinnerAudioContext.src = t, console.log(t),
            a == t && this.playbackinnerAudioContext.play(), this.playbackinnerAudioContext.onPlay(function () {
                console.log(111), o = "/static/recordbook-stop.png", n = !0, e.setData({
                    flagSoundRecording: n,
                    btnplaybacksrc: o
                });
            }), this.playbackinnerAudioContext.onEnded(function () {
                o = "/static/recordbook-playback.png", n = !1, e.setData({
                    flagSoundRecording: n,
                    btnplaybacksrc: o
                });
            }), this.playbackinnerAudioContext.onPause(function () {
                o = "/static/recordbook-playback.png", n = !1, e.setData({
                    flagSoundRecording: n,
                    btnplaybacksrc: o
                });
            }), this.playbackinnerAudioContext.onStop(function () {
                o = "/static/recordbook-playback.png", n = !1, e.setData({
                    flagSoundRecording: n,
                    btnplaybacksrc: o
                });
            }), this.playbackinnerAudioContext.onWaiting(function () {}), this.playbackinnerAudioContext.onError(function (t) {});
    },
    HintAction: function (t) {
        var e = this,
            a = this.hintinnerAudioContext.src;
        this.hintinnerAudioContext.src = t;
        this.data.current && this.data.current, this.data.pagelist;
        a == t && this.hintinnerAudioContext.play(), this.setData({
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
            a = this.data.userid,
            o = app.globalData.token;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Book/addOpusAction",
            data: {
                bookid: e,
                token: a,
                sid: o
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (e) {
                if (200 == e.statusCode) {
                    var a = e.data.id,
                        o = e.data.pagelist,
                        n = t.data.pagelist;
                    if (o.length > 0) {
                        for (var i = 0; i < n.length; i++)
                            for (var s = 0; s < o.length; s++)
                                if (o[s].page == n[i].page && void 0 !== o[s].pageaudio) {
                                    n[i].tempFilePath = o[s].pageaudio, n[i].score = o[s].score;
                                    var r = t.getScoreStyle(o[s].score, 1);
                                    n[i].star_image = r.star_image;
                                } else if (s > i) break;
                        for (i = 0; i < n.length; i++)
                            if (void 0 === n[i].tempFilePath) {
                                var d = i;
                                break;
                            }
                        d = void 0 !== d ? d : n.length - 1;
                        wx.showModal({
                            title: "提示",
                            content: "有未完成的作品，是否继续完成？",
                            cancelText: "重新开始",
                            confirmText: "继续配音",
                            success: function (e) {
                                if (e.confirm) {
                                    wx.showLoading({
                                        title: "加载中……",
                                        icon: "none",
                                        mask: !0
                                    });
                                    var a = void 0 !== d ? d + 1 : n.length,
                                        o = n[d].pagetext;
                                    t.setData({
                                        current: d,
                                        currentPage: a,
                                        pagetext: o,
                                        pagelist: n
                                    });
                                    var i = n[0].pageaudio;
                                    t.audioAction(i), wx.hideLoading();
                                } else if (e.cancel) {
                                    i = n[0].pageaudio;
                                    t.audioAction(i);
                                }
                            }
                        });
                    } else {
                        var c = n[0].pageaudio;
                        t.audioAction(c);
                    }
                    t.setData({
                        opusid: a
                    });
                } else wx.showToast({
                    title: e.data.error,
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    releaseActionNew: function () {
        for (var t, e = this, a = (this.data.userid, !0), o = this.data.pagelength, n = this.data.pagelist, i = "", s = 0, r = 0; r < o; r++) "" != n[r].tempFilePath && void 0 !== n[r].tempFilePath || (a = !1,
            i += "第" + n[r].page + "页，"), null != n[r].score && (s += parseInt(n[r].score));
        // if (t = Math.ceil(s / o), 0 == a) return i = i.substr(0, i.length - 1), wx.showToast({
        //     title: "还没有完成录制，不能发布~" + i,
        //     icon: "none",
        //     duration: 1500
        // }), !1;
        var d = this.data.opusid;
        wx.showLoading({
            title: "上传中……",
            mask: !0
        })
        app.request({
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
            success: function (a) {
                if (true) {
                // if (console.log(a.data), 200 == a.statusCode) {
                    wx.hideLoading(), e.setData({
                        isReleaseSuccess: !0
                    });
                    var o = e.data.lessonno,
                        n = e.data.lessontype,
                        i = e.data.classtype,
                        s = e.data.classlevel,
                        r = e.data.lock,
                        d = e.data.lessonid,
                        c = e.data.version,
                        l = app.globalData.token,
                        u = e.data.addPrereviewLockAPI;
                    app.request({
                        url: u,
                        data: {
                            token: l,
                            lessonno: o,
                            classtype: i,
                            level: s,
                            type: n,
                            lessonid: d,
                            lock: r + 1
                        },
                        success: function (a) {
                            console.log("过关记录保存完毕，可以进行下一关。");
                            var l = wx.getStorageSync("partList")[r + 1],
                                u = e.data.bookid,
                                g = l.type,
                                h = app.globalData.token;
                            7 == g ? wx.redirectTo({
                                url: "/package/pages/prereviewexamend/prereviewexamend?lessonno=" + o + "&classtype=" + i + "&classlevel=" + s + "&lessontype=" + n + "&sessionid=" + h + "&lessonid=" + d + "&version=" + c
                            }) : wx.redirectTo({
                                url: "/package/pages/prereviewexamend/prereviewexamend?bookid=" + u + "&lock=" + r + "&score=" + t + "&lessontype=" + n + "&lessonno=" + o + "&classlevel=" + s + "&lessonid=" + d + "&classtype=" + i + "&curpart=recordbook&version=" + c
                            });
                        }
                    });
                } else {
                    wx.hideLoading(), wx.showToast({
                        title: a.data.error,
                        icon: "none",
                        duration: 1500
                    });
                    wx.navigateBack()
                }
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
            success: function (a) {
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
    uploadRadio: function (e, a, o) {
        var i = this,
            s = this,
            r = this.data.pagelist,
            d = e,
            c = o;
        t.upload(d, function (t) {
            console.log("七牛云上传成功，音频地址：" + t.fileUrl);
            var e = t.fileUrl;
            i.updateAudioUrl(e, a, c);
        }, function (t) {
            wx.hideLoading({
                success: function () {
                    n = !1;
                }
            }), wx.showToast({
                icon: "none",
                title: "录音上传失败，再录一次吧。"
            }), r[o].tempFilePath = "", i.setData({
                swiperMove: "",
                pagelist: r,
                isplayback: !1
            });
        }, null, function (t) {
            console.log("上传进度", t.progress), console.log("已经上传的数据长度", t.totalBytesSent), console.log("预期需要上传的数据总长度", t.totalBytesExpectedToSend);
        }, function (t) {
            return s.setData({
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
    scoreAction: function (t, e, a, o, i, s) {
        var r = this,
            d = (o = o, this.data.pagelist),
            c = (i = i, this.data.current ? this.data.current : 0),
            l = this.data.score_style;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Book/addSourceScore",
            data: {
                page: d[i].page,
                pageimg: d[i].pageimgOriginal,
                pageaudio: t,
                pagetext: d[i].pagetext,
                opusid: o,
                score: s
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (t) {
                200 == t.statusCode ? (r.uploadRadio(d[i].tempFilePath, o, i), d[c].score = s,
                    d[c].star_image = l.star_image, d[c].upstate = 1, r.setData({
                        pagelist: d
                    })) : (wx.hideLoading({
                    success: function () {
                        n = !1;
                    }
                }), wx.showToast({
                    title: t.data.message,
                    icon: "none",
                    duration: 2e3
                }), d[i].tempFilePath = "", this.setData({
                    swiperMove: "",
                    pagelist: d,
                    isplayback: !1
                }));
            },
            fail: function () {
                wx.hideLoading({
                    success: function () {
                        n = !1;
                    }
                }), wx.showToast({
                    icon: "none",
                    title: "录音上传失败，再录一次吧。"
                }), d[i].tempFilePath = "", this.setData({
                    swiperMove: "",
                    pagelist: d,
                    isplayback: !1
                });
            }
        });
    },
    updateAudioUrl: function (t, e, a) {
        var o = this,
            i = this.data.pagelist;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Book/updateAudioUrl",
            data: {
                audioUrl: t,
                opusid: e,
                page: i[a].page
            },
            success: function (t) {
                200 == t.statusCode ? (wx.hideLoading({
                    success: function () {
                        n = !1;
                    }
                }), o.setData({
                    pagelist: i,
                    swiperMove: ""
                })) : (wx.hideLoading({
                    success: function () {
                        n = !1;
                    }
                }), wx.showToast({
                    icon: "none",
                    title: "录音上传失败，再录一次吧。"
                }), i[a].tempFilePath = "", o.setData({
                    swiperMove: "",
                    pagelist: i,
                    isplayback: !1
                }));
            },
            fail: function () {
                wx.hideLoading({
                    success: function () {
                        n = !1;
                    }
                }), wx.showToast({
                    icon: "none",
                    title: "录音上传失败，再录一次吧。"
                }), i[a].tempFilePath = "", this.setData({
                    swiperMove: "",
                    pagelist: i,
                    isplayback: !1
                });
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
        var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            a = this,
            o = [];
        return t < 60 ? (o.word = "try again", o.audio_src = this.data.wrong_audio, o.star_image = this.data.end_star_0,
                o.end_star = this.data.end_star_0, o.now_star = this.data.end_star_0) : t >= 60 && t < 80 ? (o.word = "good",
                o.audio_src = this.data.good_audio, o.star_image = this.data.end_star_1, o.end_star = this.data.end_star_1,
                o.now_star = this.data.end_star_1) : t >= 80 && t < 90 ? (o.word = "great", o.audio_src = this.data.great_audio,
                o.star_image = this.data.end_star_2, o.end_star = this.data.end_star_2, o.now_star = this.data.end_star_2) : t >= 90 && t < 100 ? (o.word = "excellent",
                o.audio_src = this.data.excellent_audio, o.star_image = this.data.end_star_3, o.end_star = this.data.end_star_3,
                o.now_star = this.data.end_star_3) : 100 == t && (o.word = "unbelieveable", o.audio_src = this.data.unbelieveable_audio,
                o.star_image = this.data.end_star_3, o.end_star = this.data.end_star_3, o.now_star = this.data.end_star_3),
            0 == e ? (this.HintAction(o.audio_src), this.setData({
                style_word: o.word,
                now_score: t,
                now_star: o.now_star,
                showScore: !0,
                star_image_now: o.star_image,
                end_star_now: o.end_star,
                haveScore: !0,
                score_style: o
            }), setTimeout(function () {
                a.setData({
                    showScore: !1
                });
            }, 2e3)) : 2 == e && (this.HintAction(o.audio_src), this.setData({
                style_word: o.word,
                now_score: 0,
                now_star: o.now_star,
                showScore: !0,
                star_image_now: o.star_image,
                end_star_now: o.end_star,
                haveScore: !0,
                score_style: o
            }), setTimeout(function () {
                a.setData({
                    showScore: !1
                });
            }, 2e3)), o;
    },
    jumpOnePage: function (t) {
        var e = t.currentTarget.dataset.url;
        wx.navigateTo({
            url: e
        });
    },
    preventMove: function () {
        n || (n = !0, this.data.recording ? wx.showModal({
            title: "正在录音中",
            content: "停止录音后再翻页吧。",
            showCancel: !1,
            confirmText: "我知道了",
            confirmColor: "#1edd14",
            success: function (t) {
                t.confirm && (n = !1);
            }
        }) : wx.showLoading());
    }
});
