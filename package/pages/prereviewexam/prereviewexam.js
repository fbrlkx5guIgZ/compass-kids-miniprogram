var t = require("../../../@babel/runtime/helpers/typeof"),
    e = require("../../../@babel/runtime/helpers/defineProperty"),
    a = require("../../../utils/weDownloadFile.js"),
    s = require("../../../utils/qiniuUploader.js"),
    i = getApp(),
    o = null;

const app = getApp()
Page({
    data: {
        addPrereviewLockAPI: "https://www.compass-kids.com/Vapp/Prereview/addPrereviewLock",
        audioStopSrc: "/static/receiver-beige.gif",
        audioSrc: "/static/receiver-4.png",
        isListening: !1,
        isTip: !1,
        url_pre: "https://qiniu.nicekid.com/",
        score: 0,
        rightAnswer_show: "",
        btnrecordsrc: "/static/recordbook-read.png",
        optionstyleWords: "",
        clickNo: 0,
        question_answer_str: "",
        source_score: 0,
        finished: 0,
        optionstyle_arr: [],
        optionstyleWords_arr: [],
        one_question_over: !1,
        isWrong: !1,
        downloadFileArr: [],
        downloadAudioArr: [],
        downloadImgArr: [],
        downloadProgress: 0,
        isdownload: !1,
        islock: !0,
        part23act: !1,
        part23isselected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        part33cannext: !1,
        part34cnt: 0,
        focus: !0,
        part34keyword: [
            ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
            ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
            ["z", "x", "c", "v", "b", "n", "m", "⇦"]
        ],
        part34answer: "",
        answer_no_arr: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"],
        part30replay: "#e0e0e0",
        part30ListenNo: 0,
        part30ListenEnd: !1,
        part35selectIndex: !1,
        part35rightNo: 0,
        part35IsListen: !1,
        recording: !1,
        resetshow: !1,
        havereset: !1
    },
    skip(event) {},
    onLoad: function (o) {
        // debugger
        if (!Object.keys(o).length) {
            o = {
                "index": "1",
                "lessontype": "1",
                "lessonno": "22",
                "classtype": "2",
                "classlevel": "2",
                "lessonid": "280706",
                "exam_id": "1007",
                "version": "1",
                "part_id": "3572"
            }
        }
        var n = wx.getStorageSync("zread_userid"),
            r = app.globalData.token || [];
        if (r) {
            var d = o.part_id,
                c = o.exam_id,
                l = o.lessonno,
                u = o.classtype,
                h = o.classlevel,
                p = o.lessontype,
                g = o.version,
                w = parseInt(o.index),
                _ = o.lessonid,
                f = r.userid,
                v = r.havereset,
                x = i.globalData.isIphonex,
                y = wx.getSystemInfoSync().windowHeight;
            this.setData({
                part_id: d,
                exam_id: c,
                token: n,
                token: f,
                havereset: v,
                lessonno: l,
                classtype: u,
                classlevel: h,
                lessontype: p,
                lock: w,
                lessonid: _,
                isIphonex: x,
                version: g,
                client_height: y
            });
            var A = this;
            this.innerAudioContext = wx.createInnerAudioContext(), this.part35AudioContext = wx.createInnerAudioContext();
            d = this.data.part_id;
            var k = this.data.url_pre,
                m = wx.getStorageSync("lessonPartProgress");
            m && m.exam_id == this.data.exam_id && m.part_id == this.data.part_id && this.setData({
                index_question: m.index_question,
                score: m.score,
                part30ListenNo: m.part30ListenNo,
                part30ListenEnd: m.part30ListenEnd
            })
            app.request({
                url: "https://www.compass-kids.com/Vapp/Challenge/getExamPart",
                data: {
                    part_id: d,
                    token: app.globalData.token
                },
                header: {
                    "content-type": "application/json",
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                method: "POST",
                success: function (s) {
                    if (console.log(s.data), 200 == s.statusCode) {
                        //   debugger
                        var i = s.data,
                            o = i.type;
                        35 != o && 30 != o || A.setData({
                            part: i
                        }), 37 == o && (A.recorderManager = wx.getRecorderManager(), A.recordAction());
                        var n = i.questions,
                            r = n.length,
                            d = 1;
                        A.data.index_question ? d = A.data.index_question : A.setData({
                            index_question: 1
                        });
                        var c = n[d - 1].right_answer_show.slice(0);
                        23 != o && 25 != o && 33 != o && 35 != o && 37 != o && (setTimeout(function () {
                            var t = n[A.data.index_question - 1].audio,
                                e = A.data.url_pre + t;
                            A.audioAction(A.innerAudioContext, e);
                        }, 1e3), 30 == o && wx.setKeepScreenOn({
                            keepScreenOn: !0
                        }));
                        for (var l = 0; l < n.length; l++) {
                            if (26 == o || 29 == o || 24 == o) {
                                var u = n[l].description;
                                if (u) {
                                    for (var h = u.split("^"), p = [], g = 0, w = 0; w < h.length; w++) p[g] = h[w],
                                        w < h.length - 1 && (p[g + 1] = {
                                            underline: 1,
                                            answer: ""
                                        }), g += 2;
                                    n[l].description = p;
                                }
                            }
                            n[l].letter && (n[l].letter = n[l].letter.split(";"));
                            var _ = [],
                                f = [],
                                v = n[A.data.index_question - 1].description ? n[A.data.index_question - 1].description : [];
                        }
                        if (A.setData({
                                questions: n
                            }), 25 == o || 23 == o || 37 == o) {
                            var x = new Array(),
                                y = new Array(),
                                m = 0,
                                D = 0,
                                S = 0;
                            for (l = 0; l < n.length; l++) {
                                if (n[l].audio) {
                                    var T = k + n[l].audio;
                                    m += 1, S += 1, y.push(T);
                                    for (var q = 0; q < n[l].answers_audio_show.length; q++)
                                        if ("" != n[l].answers_audio_show[q]) {
                                            var P = k + n[l].answers_audio_show[q];
                                            m += 1, S += 1, y.push(P);
                                        }
                                }
                                var L = [];
                                for (g = 0; g < n[l].pic_show.length; g++) S += 1, D += 1, L[g] = k + n[l].pic_show[g];
                                x.push(L);
                            }
                            console.log(y), a.weDownLoadFileChAudio(y, i.id, function () {
                                A.setData({
                                    isdownload: !0
                                });
                            }, function () {}, function () {
                                for (var t = A.data.downloadFileArr, e = 0; e < n.length; e++) t.push(1), n[e].audio = wx.env.USER_DATA_PATH + "/book/part" + i.id + "_audio" + e + ".mp3";
                                var a = !0;
                                15474 == A.data.userid && (a = !1), A.setData({
                                    downloadFileArr: t,
                                    downloadFinish: !0,
                                    questions: n,
                                    islock: a
                                }, function () {
                                    console.log(n);
                                    var t = n[A.data.index_question - 1].audio;
                                    console.log(t), A.audioAction(A.innerAudioContext, t);
                                });
                            }, function () {}, function () {
                                var a = A.data.downloadFileArr,
                                    s = A.data.downloadAudioArr,
                                    o = A.data.questions;
                                a.push(1), s.push(1);
                                var n = Math.floor(a.length / S * 100);
                                A.setData({
                                    downloadFileArr: a,
                                    downloadProgress: n,
                                    downloadAudioArr: s
                                });
                                var r = wx.getFileSystemManager();
                                if (s.length == m) {
                                    try {
                                        var d = r.readFileSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + i.id + "_erraudio.txt");
                                    } catch (t) {
                                        for (var c = 0; c < o.length; c++) {
                                            var l = wx.env.USER_DATA_PATH + "/book/part" + i.id + "_audio" + c + ".mp3";
                                            A.setData(e({}, "questions[" + c + "].audio", l));
                                        }
                                    }
                                    if (d) {
                                        var u = A.data.url_pre;
                                        for (c = 0; c < o.length; c++) {
                                            var h = u + o[c].audio;
                                            A.setData(e({}, "questions[" + c + "].audio", h));
                                        }
                                    }
                                }
                                if (a.length == S) {
                                    try {
                                        d = r.readFileSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + i.id + "_erraudio.txt");
                                    } catch (e) {
                                        try {
                                            var p = r.readFileSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + i.id + "_errimg.txt");
                                        } catch (e) {
                                            console.log(e);
                                            try {
                                                console.log("SS1"), r.writeFileSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + i.id + "success.txt", "1", "utf-8"),
                                                    console.log("SE1");
                                            } catch (e) {
                                                console.log(e);
                                                var g = "".concat(wx.env.USER_DATA_PATH, "/book");
                                                try {
                                                    var w = r.readdirSync(g);
                                                } catch (t) {
                                                    console.log(t);
                                                }
                                                if ("object" == t(w)) {
                                                    console.log("del start");
                                                    for (c = 0; c < w.length; c++) {
                                                        var _ = "part" + i.id;
                                                        if (-1 == w[c].indexOf(_)) try {
                                                            r.unlinkSync(g + "/" + w[c]), console.log("del success");
                                                        } catch (t) {
                                                            console.log(t);
                                                        }
                                                    }
                                                }
                                                try {
                                                    console.log("SS4"), r.writeFileSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + i.id + "success.txt", "1", "utf-8"),
                                                        console.log("SE4");
                                                } catch (t) {
                                                    console.log(t);
                                                }
                                            }
                                        }
                                    }
                                    if (p) try {
                                        r.unlinkSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + i.id + "_errimg.txt");
                                    } catch (t) {
                                        console.log(t);
                                    }
                                    if (d) try {
                                        r.unlinkSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + i.id + "_erraudio.txt");
                                    } catch (t) {
                                        console.log(t);
                                    }
                                    setTimeout(function () {
                                        var t = !0;
                                        15474 == A.data.userid && (t = !1), A.setData({
                                            downloadFinish: !0,
                                            isdownload: !1,
                                            questions: o,
                                            islock: t
                                        }, function () {
                                            var t = A.data.questions[A.data.index_question - 1].audio;
                                            A.audioAction(A.innerAudioContext, t);
                                        });
                                    }, 1e3);
                                }
                            }), a.weDownLoadFileChImg(x, i.id, function () {
                                A.setData({
                                    isdownload: !0
                                });
                            }, function () {}, function () {
                                for (var t = A.data.downloadFileArr, e = 0; e < n.length; e++)
                                    for (var a = 0; a < n[e].pic_show.length; a++) t.push(1),
                                        n[e].pic_show[a] = wx.env.USER_DATA_PATH + "/book/part" + i.id + "_" + e + "_img" + a + ".jpg";
                                var s = !0;
                                15474 == A.data.userid && (s = !1), A.setData({
                                    downloadFileArr: t,
                                    downloadFinish: !0,
                                    questions: n,
                                    islock: s
                                }, function () {
                                    console.log(n);
                                    var t = n[A.data.index_question - 1].audio;
                                    console.log(t), A.audioAction(A.innerAudioContext, t);
                                });
                            }, function () {}, function () {
                                var a = A.data.downloadFileArr,
                                    s = A.data.downloadImgArr,
                                    o = A.data.questions;
                                a.push(1), s.push(1);
                                var n = Math.floor(a.length / S * 100);
                                A.setData({
                                    downloadFileArr: a,
                                    downloadProgress: n,
                                    downloadImgArr: s
                                });
                                var r = wx.getFileSystemManager();
                                if (s.length == D) {
                                    try {
                                        var d = r.readFileSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + i.id + "_errimg.txt");
                                    } catch (t) {
                                        for (var c = 0; c < o.length; c++)
                                            for (var l = 0; l < o[c].pic_show.length; l++) {
                                                var u = wx.env.USER_DATA_PATH + "/book/part" + i.id + "_" + c + "_img" + l + ".jpg";
                                                A.setData(e({}, "questions[" + c + "].pic_show[" + l + "]", u));
                                            }
                                    }
                                    if (d) {
                                        var h = A.data.url_pre;
                                        for (c = 0; c < o.length; c++)
                                            for (l = 0; l < o[c].pic_show.length; l++) {
                                                var p = h + o[c].pic_show[l];
                                                A.setData(e({}, "questions[" + c + "].pic_show[" + l + "]", p));
                                            }
                                    }
                                }
                                if (a.length == S) {
                                    try {
                                        d = r.readFileSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + i.id + "_errimg.txt");
                                    } catch (e) {
                                        try {
                                            var g = r.readFileSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + i.id + "_erraudio.txt");
                                        } catch (e) {
                                            console.log(e);
                                            try {
                                                console.log("SS2"), r.writeFileSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + i.id + "success.txt", "1", "utf-8"),
                                                    console.log("SE2");
                                            } catch (e) {
                                                console.log(e);
                                                var w = "".concat(wx.env.USER_DATA_PATH, "/book");
                                                try {
                                                    var _ = r.readdirSync(w);
                                                } catch (t) {
                                                    console.log(t);
                                                }
                                                if ("object" == t(_)) {
                                                    console.log("del start");
                                                    for (c = 0; c < _.length; c++) {
                                                        var f = "part" + i.id;
                                                        if (-1 == _[c].indexOf(f)) try {
                                                            r.unlinkSync(w + "/" + _[c]), console.log("del success");
                                                        } catch (t) {
                                                            console.log(t);
                                                        }
                                                    }
                                                }
                                                try {
                                                    console.log("SS3"), r.writeFileSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + i.id + "success.txt", "1", "utf-8"),
                                                        console.log("SE3");
                                                } catch (t) {
                                                    console.log(t);
                                                }
                                            }
                                        }
                                    }
                                    if (d) try {
                                        r.unlinkSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + i.id + "_errimg.txt");
                                    } catch (t) {
                                        console.log(t);
                                    }
                                    if (g) try {
                                        r.unlinkSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + i.id + "_erraudio.txt");
                                    } catch (t) {
                                        console.log(t);
                                    }
                                    setTimeout(function () {
                                        var t = !0;
                                        15474 == A.data.userid && (t = !1), A.setData({
                                            downloadFinish: !0,
                                            isdownload: !1,
                                            questions: o,
                                            islock: t
                                        }, function () {
                                            var t = A.data.questions[A.data.index_question - 1].audio;
                                            A.audioAction(A.innerAudioContext, t);
                                        });
                                    }, 1e3);
                                }
                            });
                        } else A.setData({
                            questions: n,
                            downloadFinish: !0
                        });
                        if (25 == o && n[d - 1].description)
                            if (n[d - 1].description.length <= 20) {
                                A.setData({
                                    part25textalign: "part25descenter"
                                });
                            }
                        // debugger
                        A.setData({
                            part_type: o,
                            count_question: r,
                            index_question: d,
                            right_answer_show: c,
                            confirmArr: _,
                            confirmStrArr: f,
                            confirmDesStrArr: v
                        });
                    } else wx.showToast({
                        title: s.data.error,
                        icon: "none",
                        duration: 2500
                    });
                }
            }), s.init({
                region: "ECN",
                uptokenURL: "https://www.compass-kids.com/Api/Qiniu/getUploadTokenNkImg",
                domain: "https://img.nicekid.com",
                shouldUseQiniuFileName: !0
            }), this.animation = wx.createAnimation({
                delay: 0,
                duration: 100
            });
        } else wx.navigateTo({

        });
    },
    onHide: function () {
        var t = {
            part_id: this.data.part_id,
            exam_id: this.data.exam_id,
            index_question: this.data.index_question,
            score: this.data.score,
            part30ListenNo: this.data.part30ListenNo,
            part30ListenEnd: this.data.part30ListenEnd
        };
        wx.setStorageSync("lessonPartProgress", t);
    },
    onUnload: function () {
        this.data.finished;
        this.part35AudioContext.destroy(), this.innerAudioContext.destroy();
        var t = wx.getFileSystemManager(),
            e = wx.env.USER_DATA_PATH + "/book";
        try {
            t.rmdirSync(e, !0);
        } catch (t) {
            console.log(t);
        }
        var a = {
            part_id: this.data.part_id,
            exam_id: this.data.exam_id,
            index_question: this.data.index_question,
            score: this.data.score,
            part30ListenNo: this.data.part30ListenNo,
            part30ListenEnd: this.data.part30ListenEnd
        };
        wx.setStorageSync("lessonPartProgress", a);
    },
    onShow: function () {
        this.setData({
            optionstyle_arr: [],
            optionstyleWords_arr: [],
            islock: !1,
            clickanswer: "",
            isWrong: !1
        });
    },
    onShareAppMessage: function () {},
    audioStart: function (t) {
        var e = !0;
        15474 == this.data.userid && (e = !1), this.setData({
            islock: e
        });
        var a = this.data.questions,
            s = this.data.index_question;
        if (23 == a[s - 1].type || 25 == a[s - 1].type || 37 == a[s - 1].type) var i = t.currentTarget.dataset.audio;
        else i = this.data.url_pre + t.currentTarget.dataset.audio;
        this.data.isListening ? this.innerAudioContext.stop() : (this.audioAction(this.innerAudioContext, i),
            this.innerAudioContext.play());
    },
    audioAction: function (t, e) {
        var a = this,
            s = this.data.isWrong,
            i = t.src;
        t.src = e, i == e && t.play(), t.autoplay = !0, t.obeyMuteSwitch = !1, t.onPlay(function () {
            console.log("onPlay!!!"), !!a.data.isTip && a.data.isTip ? a.setData({
                isListening: !0,
                isTip: !0
            }) : a.setData({
                isListening: !0,
                isTip: !1
            });
        }), t.onEnded(function () {
            var t = a.data.part_type;
            a.data.isTip ? a.setData({
                isTip: !0,
                finishTip: !0
            }) : a.setData({
                isListening: !1,
                isTip: !1,
                islock: !1
            }), s && a.setData({
                isWrong: !1
            }), 30 == t && a.part30NextAudio();
        }), t.onPause(function () {
            console.log("onPause!!!"), a.data.isTip ? a.setData({
                isTip: !0,
                finishTip: !0
            }) : a.setData({
                isListening: !1,
                isTip: !1,
                islock: !1
            }), s && a.setData({
                isWrong: !1
            });
        }), t.onStop(function () {
            console.log("onStop!!!!"), a.data.isTip ? a.setData({
                isTip: !0,
                finishTip: !0
            }) : (console.log("Stop"), a.setData({
                isListening: !1,
                isTip: !1,
                islock: !1
            })), s && a.setData({
                isWrong: !1
            });
        });
    },
    clickOptionPart1: function (t) {
        this.setData({
            isTip: !0,
            one_question_over: !0
        });
        var e = this,
            a = this.data.questions,
            s = this.data.score,
            i = this.data.index_question,
            o = this.data.count_question,
            n = this.data.clickNo,
            r = this.data.confirmDesStrArr,
            d = this.data.part_type,
            c = t.currentTarget.dataset.answer,
            l = t.currentTarget.dataset.rightanswer,
            u = t.currentTarget.dataset.score,
            h = t.currentTarget.dataset.id ? t.currentTarget.dataset.id : c,
            p = this.data.optionstyle_arr,
            g = this.data.optionstyleWords_arr;
        u = parseInt(u);
        var w = parseInt(t.currentTarget.dataset.score),
            _ = c == l;
        if (0 == n) {
            var f = _ ? 1 : 0,
                v = a[i - 1].id;
            u = _ ? u : 0;
            this.addQuestionRecord(v, u, f, c, i);
        }
        if (_) {
            var x = "right";
            (p = [])[h] = "right";
            var y = "green-words";
            g[h] = "green-words", s += u;
            for (var A = 0; A < r.length; A++)
                if (1 == r[A].underline && "" == r[A].answer) {
                    r[A].answer = c;
                    break;
                }
            this.setData({
                confirmDesStrArr: r
            });
            var k = "#imgoption" + c;
            if (this.rightanimation(k), e.audioAction(e.innerAudioContext, "/static/right.mp3"),
                a[i - 1].audio && 31 != this.data.part_type)
                if (i < o) {
                    var m = !0;
                    15474 == e.data.userid && (m = !1), e.setData({
                        isListening: !0,
                        islock: m
                    }), e.rightAndPlayAudio(i, a, o, s, c);
                } else {
                    e.setData({
                        finished: 1
                    });
                    var D = this.data.userid,
                        S = (s = s > 100 ? 100 : s, parseInt(this.data.lock)),
                        T = this.data.lessontype,
                        q = this.data.lessonno,
                        P = this.data.classtype,
                        L = this.data.classlevel,
                        b = this.data.lessonid;
                    if (s >= 80) {
                        var C = e.data.addPrereviewLockAPI;
                        D = app.globalData.token;
                        app.request({
                            url: C,
                            data: {
                                token: D,
                                lessonno: q,
                                classtype: P,
                                level: L,
                                type: T,
                                lessonid: b,
                                lock: S + 1
                            },
                            success: function (t) {}
                        }), e.addPartResult(s);
                    } else this.addPartResult(s);
                    e.rightAndPlayAudio(i, a, o, s, c);
                }
            else if (i < o) wx.hideLoading(), setTimeout(function () {
                e.innerAudioContext.stop(), i++, r = a[i - 1].description ? a[i - 1].description : [];
                var t = !0;
                if (15474 == e.data.userid && (t = !1), 25 == d && a[i - 1].description)
                    if (a[i - 1].description.length <= 20) {
                        e.setData({
                            part25textalign: "part25descenter"
                        });
                    } else e.setData({
                        part25textalign: ""
                    });
                e.setData({
                    isListening: !0,
                    index_question: i,
                    optionstyle: "",
                    optionstyle_arr: [],
                    optionstyleWords_arr: [],
                    optionstyleWords: "",
                    rightAnswer_show: "",
                    clickNo: 0,
                    clickanswer: "",
                    one_question_over: !1,
                    islock: t,
                    confirmDesStrArr: r
                }), a[i - 1].audio && setTimeout(function () {
                    e.setData({
                        isTip: !1
                    });
                    var t = e.data.url_pre + a[i - 1].audio;
                    e.audioAction(e.innerAudioContext, t);
                }, 1500);
            }, 1500);
            else {
                e.setData({
                    finished: 1
                });
                D = this.data.userid, s = s > 100 ? 100 : s, S = parseInt(this.data.lock), T = this.data.lessontype,
                    q = this.data.lessonno, P = this.data.classtype, L = this.data.classlevel, b = this.data.lessonid;
                s >= 80 ? setTimeout(function () {
                    var t = e.data.addPrereviewLockAPI,
                        a = app.globalData.token;
                    // debugger
                    app.request({
                        url: t,
                        data: {
                            token: a,
                            lessonno: q,
                            classtype: P,
                            level: L,
                            type: T,
                            lessonid: b,
                            lock: S + 1
                        },
                        success: function (t) {}
                    }), e.addPartResult(s);
                }, 1500) : this.addPartResult(s);
            }
        } else {
            x = "wrong";
            p[h] = "wrong";
            y = "red-words";
            g[h] = "red-words";
            s -= parseInt(w / 2);
            k = "#imgoption" + c;
            this.wronganimation(k), e.wrongAndPlayAudio(i, a, c), e.setData({
                one_question_over: !1
            }), wx.hideLoading();
        }
        this.setData({
            clickanswer: c,
            optionstyle: x,
            optionstyle_arr: p,
            optionstyleWords: y,
            optionstyleWords_arr: g,
            score: s > 100 ? 100 : s,
            clickNo: ++n,
            rightAnswer_show: ""
        });
    },
    selectOption23: function (t) {
        for (var a, s = !1, i = !1, o = this.data.confirmArr, n = this.data.questions, r = this.data.index_question, d = t.currentTarget.dataset.answer, c = t.currentTarget.dataset.id, l = n[r - 1], u = l.right_answer_show, h = (this.data.selectstyle,
                0); h < o.length; h++)
            if (o[h] == c) {
                i = !0;
                break;
            }
        for (h = 0; h < o.length; h++) {
            if (o[h] == c && 1 == i) {
                var p;
                s = !0;
                console.log(c), this.setData((e(p = {}, "confirmArr[" + h + "]", 0), e(p, "part23isselected[" + (c - 1) + "]", 0),
                    e(p, "selectstyle[" + h + "]", ""), p));
                break;
            }
            if (0 == o[h] && 0 == i) {
                var g;
                s = !0;
                console.log(c), this.setData((e(g = {}, "confirmArr[" + h + "]", c), e(g, "part23isselected[" + (c - 1) + "]", 1),
                    e(g, "selectstyle[" + h + "]", ""), g));
                break;
            }
        }
        u.length > 0 && !s && (o.push(c), u.shift(d), this.setData((e(a = {}, "part23isselected[" + (c - 1) + "]", 1),
            e(a, "confirmArr", o), e(a, "right_answer_show", n[r - 1].right_answer_show), a)));
        h = 0;
        for (var w = 0; h < o.length; h++) 0 != o[h] ? w++ : w--;
        l.right_answer.split("$")[0].split(",").length == w ? this.setData({
            part23okbgc: "#FFD700",
            part23act: !0
        }) : this.setData({
            part23okbgc: "#e0e0e0",
            part23act: !1
        });
    },
    part23cancelOne: function (t) {
        var a, s = t.currentTarget.dataset.id,
            i = this.data.confirmArr,
            o = (this.data.selectstyle,
                i[s]);
        o && (this.setData((e(a = {}, "confirmArr[" + s + "]", 0), e(a, "part23isselected[" + (o - 1) + "]", 0),
            e(a, "selectstyle[" + s + "]", ""), a)), this.setData({
            part23okbgc: "#e0e0e0",
            part23act: !1
        }));
    },
    part23cancel: function (t) {
        var a = this.data.confirmArr,
            s = this.data.questions,
            i = this.data.index_question;
        console.log(s[i - 1]);
        var o = s[i - 1].right_answer.split(",");
        a = [];
        this.setData(e({
            confirmArr: a,
            selectstyle: [],
            right_answer_show: o
        }, "questions[" + (i - 1) + "].right_answer_show", o));
    },
    part23confirm: function (t) {
        var e = this.data.score,
            a = this.data.source_score,
            s = this.data.questions,
            i = this.data.index_question,
            o = this.data.count_question,
            n = this.data.confirmArr,
            r = s[i - 1],
            d = r.right_answer_show,
            c = r.score;
        c = parseInt(c);
        for (var l = "", u = 0; u < n.length; u++) l = l + n[u] + ",";
        l = l.trim().substr(0, l.length - 1);
        var h = r.right_answer.split("$");
        if (console.log(h), h[0].split(",").length == n.length) {
            this.setData({
                part23okbgc: "#e0e0e0",
                part23act: !1
            });
            var p = !1;
            for (u = 0; u < h.length; u++)
                if (l == h[u]) {
                    p = !0;
                    break;
                }
            if (p) {
                if (0 == d.length) {
                    e += c;
                    var g = s[i - 1].right_answer == l ? 1 : 0,
                        w = s[i - 1].id,
                        _ = e - a;
                    this.addQuestionRecord(w, _, g, l, i), this.setData({
                        isTip: !0,
                        one_question_over: !0
                    }), console.log("播放正确提示音");
                    if (this.audioAction(this.innerAudioContext, "/static/right.mp3", !0), i < o) {
                        var f = !0;
                        15474 == this.data.userid && (f = !1), this.setData({
                            isListening: !0,
                            islock: f
                        }), this.rightAndPlayAudio(i, s, o, e);
                    } else {
                        if (this.setData({
                                finished: 1
                            }), e >= 80) {
                            var v = this.data.lock,
                                x = this.data.lessontype,
                                y = this.data.lessonno,
                                A = this.data.classtype,
                                k = this.data.classlevel,
                                m = this.data.lessonid,
                                D = this.data.addPrereviewLockAPI,
                                S = app.globalData.token;
                            app.request({
                                url: D,
                                data: {
                                    token: S,
                                    lessonno: y,
                                    classtype: A,
                                    level: k,
                                    type: x,
                                    lessonid: m,
                                    lock: v + 1
                                },
                                success: function (t) {},
                                fail: function () {
                                    wx.showToast({
                                        title: "网络好像不太好哦，请稍后再试！！！",
                                        icon: "none"
                                    });
                                }
                            }), this.addPartResult(e);
                        }
                        this.rightAndPlayAudio(i, s, o, e);
                    }
                }
            } else {
                e -= parseInt(c / 2);
                g = s[i - 1].right_answer == l ? 1 : 0, w = s[i - 1].id, _ = e - a;
                this.addQuestionRecord(w, _, g, l, i), this.wrongAndPlayAudio(i, s);
                var T = r.right_answer.split(","),
                    q = [];
                for (u = 0; u < n.length; u++) n[u] == T[u] ? q.push("") : q.push("part23wrong");
                console.log(q), this.setData({
                    selectstyle: q
                });
            }
            this.setData({
                score: e > 100 ? 100 : e
            });
        }
    },
    selectOptionPart23: function (t) {
        var e = this,
            a = this.data.score,
            s = this.data.source_score,
            i = this.data.questions,
            o = this.data.index_question,
            n = this.data.count_question,
            r = this.data.confirmArr,
            d = this.data.confirmStrArr,
            c = this.data.confirmDesStrArr,
            l = this.data.clickNo,
            u = this.data.question_answer_str,
            h = i[o - 1],
            p = this.data.right_answer_show,
            g = t.currentTarget.dataset.score,
            w = t.currentTarget.dataset.answer,
            _ = t.currentTarget.dataset.answer_str ? t.currentTarget.dataset.answer_str : w,
            f = t.currentTarget.dataset.id;
        g = parseInt(g);
        var v = this.data.optionstyle_arr,
            x = this.data.optionstyleWords_arr;
        if (0 == l) {
            u = u ? u + "," + w : w;
        }
        if ("string" == typeof p[0] && (p[0] = p[0].trim()), "string" == typeof w && (w = w.trim()),
            1 == h.answer_type) var y = -1 != h.right_answer_show.indexOf(w.toString()) || -1 != h.right_answer_show.indexOf(f.toString());
        else y = p[0] == w || p[0] == f;
        if (y) {
            r.push(f), d.push(_);
            for (var A = 0; A < c.length; A++)
                if (1 == c[A].underline && "" == c[A].answer) {
                    c[A].answer = _;
                    break;
                }
            if (p.shift(w), l = 0, 32 == i[o - 1].type) {
                var k = this.data.url_pre + i[o - 1].answers_audio_show[w - 1];
                this.audioAction(e.innerAudioContext, k);
            }
            if (0 == p.length) {
                a += g;
                var m = y ? 1 : 0,
                    D = i[o - 1].id,
                    S = a - s;
                if (this.addQuestionRecord(D, S, m, u, o), 32 != i[o - 1].type) {
                    e.setData({
                        isTip: !0,
                        one_question_over: !0
                    }), console.log("播放正确提示音");
                    e.audioAction(e.innerAudioContext, "/static/right.mp3", !0);
                }
                if (i[o - 1].audio)
                    if (o < n) {
                        var T = !0;
                        15474 == e.data.userid && (T = !1), e.setData({
                            isListening: !0,
                            islock: T
                        }), e.rightAndPlayAudio(o, i, n, a, w);
                    } else {
                        e.setData({
                            finished: 1
                        });
                        var q = this.data.userid,
                            P = (this.data.exam_id, this.data.part_id, a = a > 100 ? 100 : a,
                                parseInt(this.data.lock)),
                            L = this.data.lessontype,
                            b = this.data.lessonno,
                            C = this.data.classtype,
                            I = this.data.classlevel,
                            R = this.data.lessonid;
                        if (a >= 80) {
                            var E = e.data.addPrereviewLockAPI;
                            q = app.globalData.token;
                            app.request({
                                url: E,
                                data: {
                                    token: q,
                                    lessonno: b,
                                    classtype: C,
                                    level: I,
                                    type: L,
                                    lessonid: R,
                                    lock: P + 1
                                },
                                success: function (t) {}
                            }), e.addPartResult(a);
                        } else this.addPartResult(a);
                        e.rightAndPlayAudio(o, i, n, a, w);
                    }
                else if (o < n) setTimeout(function () {
                    e.innerAudioContext.stop(), o++, c = i[o - 1].description ? i[o - 1].description : [];
                    var t = !0;
                    15474 == e.data.userid && (t = !1), e.setData({
                        isListening: !0,
                        index_question: o,
                        source_score: a,
                        optionstyle: "",
                        optionstyleWords: "",
                        optionstyle_arr: [],
                        optionstyleWords_arr: [],
                        confirmArr: [],
                        confirmStrArr: [],
                        confirmDesStrArr: c,
                        right_answer_show: i[o - 1].right_answer_show.slice(0),
                        question_answer_str: "",
                        clickanswer: "",
                        one_question_over: !1,
                        islock: t
                    }), i[o - 1].audio && setTimeout(function () {
                        e.setData({
                            isTip: !1
                        });
                        var t = e.data.url_pre + i[o - 1].audio;
                        e.audioAction(e.innerAudioContext, t);
                    }, 1e3);
                }, 1e3);
                else {
                    e.setData({
                        finished: 1
                    });
                    q = this.data.userid, this.data.exam_id, this.data.part_id, a = a > 100 ? 100 : a,
                        P = parseInt(this.data.lock), L = this.data.lessontype, b = this.data.lessonno,
                        C = this.data.classtype, I = this.data.classlevel, R = this.data.lessonid;
                    if (a >= 80) {
                        E = e.data.addPrereviewLockAPI, q = app.globalData.token;
                        app.request({
                            url: E,
                            data: {
                                token: q,
                                lessonno: b,
                                classtype: C,
                                level: I,
                                type: L,
                                lessonid: R,
                                lock: P + 1
                            },
                            success: function (t) {}
                        }), e.addPartResult(a);
                    } else this.addPartResult(a);
                }
            }
            var F = "right",
                N = "green-words";
            v = [], x[f] = "green-words";
            for (var U = 0; U < x.length; U++) "red-words" == x[U] && (x[U] = "");
        } else {
            l++;
            F = "wrong", N = "red-words";
            v[f] = "wrong", x[f] = "red-words", a -= parseInt(g / 2);
            m = y ? 1 : 0, D = i[o - 1].id, S = a - s;
            this.addQuestionRecord(D, S, m, u, o), e.wrongAndPlayAudio(o, i, w);
        }
        e.setData({
            clickanswer: f,
            optionstyle: F,
            optionstyleWords: N,
            optionstyle_arr: v,
            optionstyleWords_arr: x,
            score: a > 100 ? 100 : a,
            confirmArr: r,
            confirmStrArr: d,
            confirmDesStrArr: c,
            right_answer_show: p,
            clickNo: l,
            question_answer_str: u
        });
    },
    addQuestionRecord: function (t, e, a, s, i) {
        var o = this.data.userid,
            n = wx.getStorageSync("zread_userid") ? wx.getStorageSync("zread_userid") : "",
            r = this.data.exam_id,
            d = this.data.part_id;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Challenge/addQuestionRecord",
            data: {
                exam_id: r,
                part_id: d,
                question_id: t,
                token: o,
                score: e,
                isright: a,
                answer: s,
                index: i,
                book_userid: n
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (t) {
                console.log(t.data);
            },
            fail: function () {
                wx.showToast({
                    title: "网络好像不太好哦，请稍后再试！！！",
                    icon: "none"
                }), that.setDate({
                    finished: 0,
                    part23okbgc: "#FD700",
                    part23act: !0
                });
            }
        });
    },
    addPartResult: function (t) {
        var e = this,
            a = this.data.questions,
            s = this.data.part_type,
            i = this.data.userid,
            o = wx.getStorageSync("zread_userid") ? wx.getStorageSync("zread_userid") : "",
            n = this.data.exam_id,
            r = this.data.part_id,
            d = (t = t > 100 ? 100 : t,
                parseInt(this.data.lock)),
            c = this.data.lessontype,
            l = this.data.lessonno,
            u = this.data.classtype,
            h = this.data.classlevel,
            p = this.data.lessonid,
            g = this.data.version,
            w = app.globalData.token;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Challenge/addPartResult",
            data: {
                exam_id: n,
                part_id: r,
                token: i,
                score: t,
                book_userid: o
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (o) {
                if (console.log(o.data), console.log(a), !a[e.data.index_question - 1].audio || 37 == s || 31 == s) {
                    var _ = wx.getStorageSync("partList") || [];
                    7 == (void 0 !== _[d + 1].type ? _[d + 1].type : null) ? wx.redirectTo({
                        url: "/package/pages/prereviewexamend/prereviewexamend?lessonno=" + l + "&classtype=" + u + "&classlevel=" + h + "&lessontype=" + c + "&sessionid=" + w + "&lessonid=" + p + "&index=" + d + "&pflg=0&version=" + g
                    }) : wx.redirectTo({
                        url: "/package/pages/prereviewexamend/prereviewexamend?exam_id=" + n + "&part_id=" + r + "&score=" + t + "&userid=" + i + "&lock=" + d + "&lessontype=" + c + "&lessonno=" + l + "&classlevel=" + h + "&classtype=" + u + "&lessonid=" + p + "&version=" + g
                    });
                }
            },
            fail: function () {
                wx.showToast({
                    title: "网络好像不太好哦，请稍后再试！！！",
                    icon: "none"
                }), that.setDate({
                    finished: 0,
                    part23okbgc: "#FD700",
                    part23act: !0
                });
            }
        });
    },
    examPartSuspend: function () {
        var t = this.data.score,
            e = this.data.exam_id,
            a = this.data.part_id,
            s = this.data.userid;
        app.request({
            url: "https://www.compass-kids.com/Vbook/Challenge/examPartSuspend",
            data: {
                exam_id: e,
                part_id: a,
                token: s,
                score: t
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (t) {
                console.log(t.data);
            }
        }), this.initdata();
    },
    initdata: function () {
        var t = this.data.questions;
        this.setData({
            index_question: 0,
            source_score: 0,
            score: 0,
            optionstyle: "",
            optionstyleWords: "",
            confirmArr: [],
            confirmStrArr: [],
            right_answer_show: t[0].right_answer_show.slice(0),
            clickNo: 0
        });
    },
    wrongAndPlayAudio: function (t, e) {
        var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            s = this,
            i = !0;
        if (15474 == s.data.userid && (i = !1), s.setData({
                isTip: !0,
                isWrong: !0,
                islock: i
            }), 32 == e[t - 1].type) {
            s.setData({
                part32answeraudio: !1,
                one_question_over: !1
            });
            var o = s.data.url_pre + e[t - 1].answers_audio_show[a - 1],
                n = wx.createInnerAudioContext();
            s.part32wrongAudioAction(n, o, t, e);
        } else {
            var r = "/static/wrong.mp3";
            s.audioAction(s.innerAudioContext, r);
            var d = [];
            e[t - 1].audio && setTimeout(function () {
                if (s.setData({
                        isTip: !1,
                        one_question_over: !1,
                        optionstyle_arr: d,
                        part34answer: "",
                        part34answercolor: "black"
                    }), 23 == e[t - 1].type || 25 == e[t - 1].type) var a = e[t - 1].audio;
                else a = s.data.url_pre + e[t - 1].audio;
                s.audioAction(s.innerAudioContext, a);
            }, 1500);
        }
    },
    rightAndPlayAudio: function (t, e, a, s) {
        var i = this,
            o = this,
            n = !0;
        15474 == o.data.userid && (n = !1), this.setData({
            right_audio_played: !1,
            islock: n
        }), setTimeout(function () {
            if (15474 == o.data.userid) var n = "/static/right.mp3";
            else if (23 == e[t - 1].type || 25 == e[t - 1].type) n = e[t - 1].audio;
            else n = i.data.url_pre + e[t - 1].audio;
            var r = wx.createInnerAudioContext();
            o.twoAudioAction(r, n, a, s);
        }, 500);
    },
    twoAudioAction: function (t, e, a, s) {
        var i = this;
        this.data.isListening && this.innerAudioContext.stop(), t.src = e, t.play(), t.obeyMuteSwitch = !1,
            t.onPlay(function () {
                i.setData({
                    isListening: !0,
                    isTip: !1
                });
            }), t.onPause(function () {
                i.setData({
                    isListening: !1,
                    islock: !1
                });
            }), t.onStop(function () {
                i.setData({
                    isListening: !1,
                    islock: !1
                });
            }), t.onEnded(function () {
                if (i.data.right_audio_played) i.setData({
                    right_audio_played: !0
                });
                else {
                    var t = i.data.questions,
                        e = i.data.index_question;
                    setTimeout(function () {
                        if (console.log("正确后原音播放结束，跳转下一题"), e < a) {
                            e++;
                            var o = t[e - 1].description ? t[e - 1].description : [],
                                n = !0;
                            15474 == i.data.userid && (n = !1), i.setData({
                                isTip: !1,
                                right_audio_played: !0,
                                index_question: e,
                                isListening: !0,
                                optionstyle: "",
                                optionstyle_arr: [],
                                optionstyleWords_arr: [],
                                optionstyleWords: "",
                                rightAnswer_show: "",
                                clickNo: 0,
                                clickanswer: "",
                                one_question_over: !1,
                                source_score: s,
                                confirmArr: [],
                                confirmStrArr: [],
                                confirmDesStrArr: o,
                                right_answer_show: t[e - 1].right_answer_show.slice(0),
                                question_answer_str: "",
                                part23isselected: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                                islock: n,
                                part34answer: "",
                                part34answercolor: "black",
                                part34cnt: 0,
                                focus: !0
                            }), setTimeout(function () {
                                if (23 == t[e - 1].type || 25 == t[e - 1].type) var a = t[e - 1].audio;
                                else a = i.data.url_pre + t[e - 1].audio;
                                console.log("下一题调整成功，播放题目音频"), i.audioAction(i.innerAudioContext, a);
                            }, 1e3);
                        } else {
                            i.setData({
                                finished: 1
                            });
                            var r = i.data.userid,
                                d = i.data.exam_id,
                                c = i.data.part_id;
                            s = s > 100 ? 100 : s;
                            var l = parseInt(i.data.lock),
                                u = i.data.lessontype,
                                h = i.data.lessonno,
                                p = i.data.classtype,
                                g = i.data.classlevel,
                                w = i.data.lessonid,
                                _ = i.data.version,
                                f = app.globalData.token,
                                v = wx.getStorageSync("partList") || [];
                            7 == (void 0 !== v[l + 1].type ? v[l + 1].type : null) ? wx.redirectTo({
                                url: "/package/pages/prereviewexamend/prereviewexamend?lessonno=" + h + "&classtype=" + p + "&classlevel=" + g + "&lessontype=" + u + "&sessionid=" + f + "&lessonid=" + w + "&index=" + l + "&pflg=0&version=" + _
                            }) : wx.redirectTo({
                                url: "/package/pages/prereviewexamend/prereviewexamend?exam_id=" + d + "&part_id=" + c + "&score=" + s + "&userid=" + r + "&lock=" + l + "&lessontype=" + u + "&lessonno=" + h + "&classlevel=" + g + "&classtype=" + p + "&lessonid=" + w + "&version=" + _
                            });
                        }
                    });
                }
            });
    },
    part32wrongAudioAction: function (t, e, a, s) {
        var i = this,
            o = this.data.part32answeraudio;
        this.data.isListening && this.innerAudioContext.stop(), t.src = e, console.log(t.src),
            t.play(), t.obeyMuteSwitch = !1, t.onPlay(function () {
                i.setData({
                    isListening: !0,
                    isTip: !1
                });
            }), t.onPause(function () {
                i.setData({
                    isListening: !1,
                    islock: !1
                });
            }), t.onStop(function () {
                i.setData({
                    isListening: !1,
                    islock: !1
                });
            }), t.onEnded(function () {
                if (console.log("part32Onend"), o) i.setData({
                    part32answeraudio: !0
                });
                else {
                    i.setData({
                        isWrong: !0
                    });
                    i.audioAction(i.innerAudioContext, "/static/wrong.mp3"), i.setData({
                        part32answeraudio: !0
                    }), setTimeout(function () {
                        i.setData({
                            isTip: !1,
                            optionstyle_arr: []
                        });
                        var t = i.data.url_pre + s[a - 1].audio;
                        i.audioAction(i.innerAudioContext, t);
                    }, 2e3);
                }
            });
    },
    audioRepeat: function (t) {
        this.setData({
            isTip: !0,
            one_question_over: !0
        });
        var e = this.data.index_question,
            a = this.data.questions;
        if (32 == a[e - 1].type) {
            var s = t.currentTarget.dataset.answer;
            this.wrongAndPlayAudio(e, a, s);
        } else this.wrongAndPlayAudio(e, a);
    },
    part29ImgPreview: function (t) {
        var e = t.currentTarget.dataset.url;
        wx.previewImage({
            url: e,
            urls: [e]
        });
    },
    part33Answer: function () {
        var t = this;
        wx.chooseImage({
            count: 1,
            sizeType: ["original", "compressed"],
            sourceType: ["album", "camera"],
            success: function (e) {
                var a = e.tempFilePaths;
                t.setData({
                    part33pictrue: a[0],
                    part33cannext: !0
                });
            }
        });
    },
    part33Next: function () {
        var t = this,
            e = this.data.part33pictrue;
        if (e) {
            wx.showLoading({
                title: "上传中.."
            });
            var a = e;
            console.log(a), s.upload(a, function (e) {
                console.log("七牛云上传成功，音频地址：" + e.fileUrl);
                var a = e.fileUrl;
                t.part33AnswerAction(a);
            }, function (t) {}, null, function (t) {
                console.log("上传进度", t.progress), console.log("已经上传的数据长度", t.totalBytesSent), console.log("预期需要上传的数据总长度", t.totalBytesExpectedToSend);
            }, function (e) {
                return t.setData({
                    cancelTask: e
                });
            });
        } else wx.showModal({
            title: "提示",
            content: "请通过拍照按钮\n拍照完成作业哦",
            showCancel: !1,
            confirmText: "我知道了",
            confirmColor: "#1edd14",
            success: function (t) {}
        });
    },
    part33AnswerAction: function (t) {
        var e = this.data.questions,
            a = this.data.index_question,
            s = this.data.count_question,
            i = e[a - 1].id;
        this.addQuestionRecord(i, 0, 1, t, a), a < s ? (a++, wx.hideLoading(), this.setData({
            index_question: a,
            part33pictrue: null,
            part33cannext: !1
        })) : this.insertPicPartToHw();
    },
    part33MyAnswer: function () {
        var t = this.data.part33pictrue;
        this.data.part33cannext ? wx.previewImage({
            urls: [t]
        }) : wx.showModal({
            title: "提示",
            content: "请通过拍照按钮\n拍照上传后才能预览哦",
            showCancel: !1,
            confirmText: "我知道了",
            confirmColor: "#1edd14",
            success: function (t) {}
        });
    },
    part34input: function (t) {
        var e = t.currentTarget.dataset.word,
            a = this.data.part34answer;
        if ("⇦" == e) {
            if (!a) return;
            a = a.substr(0, a.length - 1);
        } else a += e;
        this.setData({
            part34answer: a
        });
    },
    part34confirm: function () {
        var t = this,
            e = this.data.part34answer,
            a = this.data.part34cnt;
        if (e) {
            this.setData({
                islock: !0
            }), a++;
            var s = this,
                i = this.data.score,
                o = this.data.questions,
                n = this.data.index_question,
                r = this.data.count_question,
                d = o[n - 1].right_answer,
                c = e == d ? 1 : 0,
                l = o[n - 1].id,
                u = c ? o[n - 1].score : 0,
                h = c,
                p = e;
            if (this.addQuestionRecord(l, u, h, p, n), c) {
                i += parseInt(u), this.setData({
                    part34answercolor: "green"
                });
                if (console.log("播放正确提示音"), s.audioAction(s.innerAudioContext, "/static/right.mp3"),
                    n < r) {
                    var g = !0;
                    15474 == s.data.userid && (g = !1), s.setData({
                        isListening: !0,
                        islock: g
                    }), s.rightAndPlayAudio(n, o, r, i);
                } else {
                    s.setData({
                        finished: 1
                    });
                    var w = this.data.userid,
                        _ = (this.data.exam_id, this.data.part_id, i = i > 100 ? 100 : i,
                            parseInt(this.data.lock)),
                        f = this.data.lessontype,
                        v = this.data.lessonno,
                        x = this.data.classtype,
                        y = this.data.classlevel,
                        A = this.data.lessonid;
                    if (i >= 80) {
                        var k = s.data.addPrereviewLockAPI;
                        w = app.globalData.token;
                        app.request({
                            url: k,
                            data: {
                                token: w,
                                lessonno: v,
                                classtype: x,
                                level: y,
                                type: f,
                                lessonid: A,
                                lock: _ + 1
                            },
                            success: function (t) {}
                        }), s.addPartResult(i);
                    } else this.addPartResult(i);
                    s.rightAndPlayAudio(n, o, r, i);
                }
            } else if (a >= 3) i += 0, wx.showModal({
                title: "错题次数",
                content: "答题错误超过3次\n本题正确答案是： " + d + " ",
                showCancel: !1,
                confirmText: "我知道了",
                confirmColor: "#1edd14",
                success: function (e) {
                    e.confirm && (t.setData({
                        part34answer: d,
                        focus: !1
                    }), s.rightAndPlayAudio(n, o, r, i));
                }
            });
            else {
                var m = o[n - 1].score;
                i -= parseInt(m / 2), this.setData({
                    part34answercolor: "red",
                    part34cnt: a
                }), s.wrongAndPlayAudio(n, o);
            }
            this.setData({
                score: i > 100 ? 100 : i
            });
        } else wx.showToast({
            title: "请输入答案再确定",
            icon: "none"
        });
    },
    insertPicPartToHw: function () {
        var t = this,
            e = this.data.classtype,
            a = this.data.lessonno,
            s = this.data.classlevel,
            i = this.data.lessontype,
            o = this.data.lessonid,
            n = this.data.userid,
            r = this.data.part_id;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Exam/insertPicPartToHw",
            data: {
                classtype: e,
                lessonno: a,
                classlevel: s,
                lessontype: i,
                lessonid: o,
                token: n,
                part_id: r
            },
            success: function (n) {
                if (wx.hideLoading(), 200 == n.statusCode) {
                    var r = t.data.addPrereviewLockAPI,
                        d = app.globalData.token,
                        c = parseInt(t.data.lock);
                    app.request({
                        url: r,
                        data: {
                            token: d,
                            lessonno: a,
                            classtype: e,
                            level: s,
                            type: i,
                            lessonid: o,
                            lock: c + 1
                        },
                        success: function (t) {}
                    });
                    t.addPartResult(0);
                } else wx.showToast({
                    title: "请重试……",
                    icon: "none"
                });
            }
        });
    },
    part30Pre: function () {
        var t = this.data.questions,
            e = this.data.index_question,
            a = this.data.count_question;
        if (e > 1 && a > 1) {
            e--, this.setData({
                index_question: e
            }), 1 == e && this.setData({
                part30prebg: "#e0e0e0"
            });
            var s = t[e - 1].audio;
            this.audioAction(this.innerAudioContext, s);
        }
    },
    part30audioController: function () {
        var t = this.data.isListening,
            e = this.data.index_question,
            a = this.data.questions,
            s = this.data.url_pre,
            i = (this.data.count_question,
                this.data.part30ListenEnd);
        t ? this.innerAudioContext.pause() : i ? (e = 1, this.setData({
            index_question: e,
            part30replay: "#e0e0e0",
            part30ListenEnd: !1
        }), this.innerAudioContext.src = s + a[e - 1].audio, this.innerAudioContext.play()) : this.innerAudioContext.play();
    },
    part30replay: function () {
        var t = this.data.isListening,
            e = this.data.questions,
            a = this.data.url_pre,
            s = (this.data.part30ListenNo,
                this.data.part30ListenEnd);
        !t && s && (this.setData({
            index_question: 1,
            part30replay: "#e0e0e0",
            part30ListenEnd: !1
        }), this.innerAudioContext.src = a + e[0].audio, this.innerAudioContext.play());
    },
    part30NextAudio: function () {
        var t = this.data.questions,
            e = this.data.index_question,
            a = this.data.count_question,
            s = this.data.url_pre,
            i = this.data.part30ListenNo,
            o = this.data.part;
        if (e < a) {
            e++, this.setData({
                index_question: e
            });
            var n = s + t[e - 1].audio;
            this.innerAudioContext.src = n, this.innerAudioContext.play();
        } else {
            if ("课堂说明" == o.title) return void this.part30Next();
            i < 1 ? (i++, this.setData({
                part30replay: "#FFD700",
                part30ListenNo: i,
                part30ListenEnd: !0
            })) : this.part30Next();
        }
    },
    part30Next: function () {
        var t = this.data.userid,
            e = this.data.exam_id,
            a = this.data.part_id,
            s = parseInt(this.data.lock),
            i = this.data.lessontype,
            o = this.data.lessonno,
            n = this.data.classtype,
            r = this.data.classlevel,
            d = this.data.lessonid,
            c = this.data.version,
            l = this.data.addPrereviewLockAPI,
            u = app.globalData.token;
        app.request({
            url: l,
            data: {
                token: t,
                lessonno: o,
                classtype: n,
                level: r,
                type: i,
                lessonid: d,
                lock: s + 1
            },
            success: function (l) {
                var h = wx.getStorageSync("partList") || [];
                7 == (void 0 !== h[s + 1].type ? h[s + 1].type : null) ? wx.redirectTo({
                    url: "/package/pages/prereviewexamend/prereviewexamend?lessonno=" + o + "&classtype=" + n + "&classlevel=" + r + "&lessontype=" + i + "&sessionid=" + u + "&lessonid=" + d + "&pflg=0&version=" + c
                }) : wx.redirectTo({
                    url: "/package/pages/prereviewexamend/prereviewexamend?exam_id=" + e + "&part_id=" + a + "&userid=" + t + "&lock=" + s + "&lessontype=" + i + "&lessonno=" + o + "&classlevel=" + r + "&classtype=" + n + "&lessonid=" + d + "&version=" + c
                });
            }
        });
    },
    part35audioController: function () {
        var t = this.data.part,
            e = this.data.url_pre + t.audio;
        this.part35AudioContext.src != e ? this.part35AudioAction(this.part35AudioContext, e) : this.data.part35IsListen ? this.part35AudioContext.pause() : this.part35AudioContext.play();
    },
    part35answer: function (t) {
        var e = t.currentTarget.dataset.index;
        if (e != this.data.part35selectIndex) {
            var a = t.changedTouches[0].clientX,
                s = t.changedTouches[0].clientY,
                i = wx.getSystemInfoSync(),
                o = "";
            o += a > i.windowWidth / 2 ? "right:0;" : "left:0;", o += s > i.windowHeight / 2 ? "bottom:70rpx;" : "top:76rpx;",
                this.setData({
                    part35selector_position: o
                }), this.setData({
                    part35selectIndex: e,
                    index_question: e,
                    optionstyleWords_arr: []
                });
        } else this.setData({
            part35selectIndex: !1
        });
    },
    part35answerSel: function (t) {
        var a = this.data.count_question,
            s = this.data.part.answer_arr,
            i = t.currentTarget.dataset.answer,
            o = t.currentTarget.dataset.id,
            n = parseInt(t.currentTarget.dataset.score),
            r = this.data.questions,
            d = parseInt(this.data.score),
            c = this.data.part35selectIndex,
            l = this.data.part35rightNo,
            u = r[c - 1].right_answer_show,
            h = this.data.optionstyleWords_arr,
            p = -1 == u.indexOf(i) ? 0 : 1,
            g = r[c - 1].id,
            w = 1 == p ? n : 0;
        if (this.addQuestionRecord(g, w, p, i, c), p) {
            var _;
            if (++l >= a) {
                this.setData({
                    part30replay: "#FFD700"
                });
            }
            d = (d += n) > 100 ? 100 : d, s[c - 1] = i, this.setData((e(_ = {}, "part.answer_arr", s),
                e(_, "score", d), e(_, "part35rightNo", l), _));
            console.log("播放正确提示音"), this.audioAction(this.innerAudioContext, "/static/right.mp3"),
                this.setData({
                    part35selectIndex: !1,
                    optionstyleWords_arr: []
                });
        } else h[o] = "red-words", d = (d -= parseInt(n / 2)) > 100 ? 100 : d, this.setData({
            score: d,
            optionstyleWords_arr: h
        }), this.wrongAndPlayAudio(c, r);
    },
    part35Next: function () {
        if (!(this.data.part35rightNo < this.data.count_question)) {
            var t = this.data.score;
            if ((t = t > 100 ? 100 : t) >= 80) {
                var e = this.data.userid,
                    a = parseInt(this.data.lock),
                    s = this.data.lessontype,
                    i = this.data.lessonno,
                    o = this.data.classtype,
                    n = this.data.classlevel,
                    r = this.data.lessonid,
                    d = this.data.addPrereviewLockAPI;
                app.request({
                    url: d,
                    data: {
                        token: e,
                        lessonno: i,
                        classtype: o,
                        level: n,
                        type: s,
                        lessonid: r,
                        lock: a + 1
                    },
                    success: function (t) {}
                });
            }
            this.addPartResult(t);
        }
    },
    part35AudioAction: function (t, e) {
        var a = this;
        t.src = e, t.play(), t.autoplay = !0, t.obeyMuteSwitch = !1, t.onPlay(function () {
            a.setData({
                part35IsListen: !0
            });
        }), t.onEnded(function () {
            a.setData({
                part35IsListen: !1
            });
        }), t.onPause(function () {
            a.setData({
                part35IsListen: !1
            });
        }), t.onStop(function () {
            a.setData({
                part35IsListen: !1
            });
        });
    },
    recordAction: function () {
        var t = this;
        this.recorderManager.onStart(function () {
            t.setData({
                btnrecordsrc: "/static/record-stop-white.png",
                recording: !0
            });
        }), this.recorderManager.onStop(function (e) {
            var a = e.tempFilePath;
            t.uploadRadio(a);
            t.setData({
                recording: !1,
                btnrecordsrc: "/static/recordbook-read.png"
            });
        }), this.recorderManager.onPause(function () {
            t.setData({
                btnrecordsrc: "/static/recordbook-read.png",
                recording: !1
            });
        }), this.recorderManager.onFrameRecorded(function (t) {});
    },
    recordController: function () {
        var t = this.data.recording;
        this.data.isListening || (t ? this.recorderManager.stop() : this.recorderManager.start());
    },
    uploadRadio: function (t) {
        var e = this,
            a = this,
            i = t,
            o = this.data.questions,
            n = this.data.index_question,
            r = o[n - 1],
            d = this.data.count_question;
        s.upload(i, function (t) {
            var a = t.fileUrl;
            if (e.addQuestionRecord(r, 100, 1, a, n), n < d) {
                n++, e.setData({
                    index_question: n
                });
                var s = o[n - 1].audio;
                e.audioAction(e.innerAudioContext, s);
            } else e.addPartResult(100);
        }, function (t) {
            wx.hideLoading();
        }, null, function (t) {
            console.log("上传进度", t.progress), console.log("已经上传的数据长度", t.totalBytesSent), console.log("预期需要上传的数据总长度", t.totalBytesExpectedToSend);
        }, function (t) {
            return a.setData({
                cancelTask: t
            });
        });
    },
    rightanimation: function (t) {
        for (var e = this, a = 3, s = [{
                scale: [1.1, 1.1]
            }]; a > 0;) s.push({
            rotate: 5
        }), s.push({
            rotate: -5
        }), a--;
        s.push({
            scale: [1, 1]
        }), s.push({
            rotate: 0
        }), this.animate(t, s, 500, function () {
            e.clearAnimation(t);
        });
    },
    wronganimation: function (t) {
        for (var e = this, a = 3, s = []; a > 0;) s.push({
            translateX: 10
        }), s.push({
            translateX: -10
        }), a--;
        s.push({
            translateX: 0
        }), this.animate(t, s, 300, function () {
            e.clearAnimation(t);
        });
    },
    resetAll: function () {
        var t = this;
        if (!this.data.resetshow) return this.setData({
            resetshow: !0
        }), clearTimeout(o), void(o = setTimeout(function () {
            t.setData({
                resetshow: !1
            });
        }, 3e3));
        this.innerAudioContext.stop(), this.setData({
            islock: !1,
            isTip: !1,
            isListening: !1,
            finished: 0,
            part23okbgc: "#FFD700",
            part23act: !0
        });
    },
    part31click: function (t) {
        var e = t.currentTarget.dataset.answer,
            a = this.data.questions[this.data.index_question - 1].answers_audio_show[e - 1];
        a = this.data.url_pre + a, this.setData({
            clickanswer: e,
            optionstyle: "selected"
        }), this.audioAction(this.innerAudioContext, a), this.innerAudioContext.play();
    },
    part31confirm: function (t) {
        var e = this.data.clickanswer,
            a = this.data.questions,
            s = this.data.index_question;
        e && (t.currentTarget.dataset.answer = e, t.currentTarget.dataset.rightanswer = a[s - 1].right_answer,
            t.currentTarget.dataset.score = a[s - 1].score, this.clickOptionPart1(t));
    }
});
