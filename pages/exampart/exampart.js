var t = require("../../@babel/runtime/helpers/defineProperty");

const app = getApp()
Page({
    data: {
        uploadRecordAPI: "https://api.example.com/Vapp/Exam/uploadRecord",
        recordQiniuUrl: "http://resources.example.com//",
        getQuestionsAPI: "https://api.example.com/Vapp/Exam/getQuestion",
        answerQuestionAPI: "https://api.example.com/Vapp/Exam/answerQuestion",
        audioStopSrc: "https://api.example.com/huiben/material/receiver-beige-20200911.gif?v=1.0",
        audioSrc: "https://api.example.com/huiben/material/receiver-4-20200911.png",
        url_pre: "https://resources.example.com/",
        isListening: !0,
        questionsList: null,
        questions: null,
        part_type: null,
        count: null,
        selectid: -1,
        partindex: 0,
        isplayback: !1,
        flagOriginalSound: !0,
        recording: !1,
        flagSoundRecording: !1,
        nextclicked: !1,
        part14answer: "",
        part14answerArr: [],
        part35OK: !1,
        answer_no_arr: [ "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z" ],
        part35IsListen: !1,
        part34cnt: 0,
        focus: !0,
        part34keyword: [ [ "q", "w", "e", "r", "t", "y", "u", "i", "o", "p" ], [ "a", "s", "d", "f", "g", "h", "j", "k", "l" ], [ "z", "x", "c", "v", "b", "n", "m", "⇦" ] ],
        part34answer: "",
        confirmDesStrArr: [],
        showquestionsNo: !0,
        showcancel: !1,
        showreferenceans: !1
    },
    onLoad: function(t) {
        if (0 == app.globalData.token && wx.redirectTo({
            
        }), null === t.examid || void 0 === t.examid) wx.navigateBack({
            delta: 1
        }); else var a = t.examid;
        if (null === t.index || void 0 === t.index) wx.navigateBack({
            delta: 1
        }); else var i = t.index;
        if (null === t.partposition || void 0 === t.partposition) var e = 0; else e = t.partposition;
        var s = t.examresultid, n = wx.getStorageSync("exampartList")[i].questions, r = n.length;
        this.setData({
            questionsList: n,
            examid: a,
            examresultid: s,
            count: r,
            partindex: parseInt(i),
            partposition: parseInt(e)
        }), this.recorderManager = wx.getRecorderManager(), this.recordAction(), this.playbackinnerAudioContext = wx.createInnerAudioContext(), 
        this.part35AudioContext = wx.createInnerAudioContext(), this.playbackAction();
    },
    onReady: function() {
        var t = wx.getSystemInfoSync(), a = t.windowHeight, i = t.windowWidth;
        i > a && a < 947 && (a = 947.3333333), this.setData({
            windowHeight: a,
            windowWidth: i
        });
    },
    onShow: function() {
        var t = this.data.partposition, a = this.data.questionsList[t][1], i = this.data.questionsList[t][0];
        this.data.examid;
        this.innerAudioContext = wx.createInnerAudioContext(), this.getQuestions(i, a, t);
    },
    onHide: function() {
        this.innerAudioContext.stop(), this.playbackinnerAudioContext.stop();
    },
    onUnload: function() {
        this.innerAudioContext.destroy(), this.playbackinnerAudioContext.destroy();
    },
    nextQuestion: function() {
        wx.showLoading({
            title: "加载中……",
            mask: !0
        });
        var t = this.data.nextclicked;
        if (this.setData({
            confirmDesStrArr: [],
            one_question_over: !0,
            nextclicked: !0,
            isfinish: !1,
            showcancel: !1
        }), !t) {
            var a = this.data.partposition + 1, i = this.data.examid, e = this.data.questionsList[a - 1][1], s = this.data.questionsList[a - 1][0], n = app.globalData.token, r = this.data.myAnswer, o = this.data.questions.score, d = this.data.questions, u = this.data.myRecord, h = this.data.part14answer, p = this.data.part34answer;
            if (27 == d.type || 29 == d.type || 12 == d.type || 8 == d.type) var c = d.answer_show[r[0] - 1]; else if (30 == d.type) {
                c = u;
                o = null;
            } else if (14 == d.type) c = h; else if (34 == d.type) c = p; else if (31 == d.type) c = r[0]; else {
                c = "";
                for (var l = 0; l < r.length; l++) c += r[l] + ",";
                c = c.substring(0, c.length - 1);
            }
            if (this.anwserQuestion(i, s, e, n, o, c), a == this.data.count) return wx.hideLoading(), 
            void wx.navigateBack();
            var f = this.data.questionsList[a][0], w = this.data.questionsList[a][1];
            this.getQuestions(f, w, a);
        }
    },
    PreQuestion: function(t) {
        wx.showLoading({
            title: "加载中……",
            mask: !0
        });
        var a = this.data.nextclicked;
        if (this.setData({
            confirmDesStrArr: [],
            one_question_over: !0,
            nextclicked: !0,
            isfinish: !1,
            showcancel: !1
        }), !a) {
            var i = this.data.partposition - 1;
            if (i < 0) return wx.hideLoading(), void wx.navigateBack();
            var e = this.data.questionsList[i][0], s = this.data.questionsList[i][1];
            this.getQuestions(e, s, i);
        }
    },
    getQuestions: function(t, a, i) {
        var e = this.data.examresultid, s = this.data.getQuestionsAPI, n = this;
        app.request({
            url: s,
            method: "POST",
            data: {
                partid: t,
                questionid: a,
                examresultid: e
            },
            header: {
                "content-type": "application/x-www-form-urlencoded"
            },
            success: function(t) {
                if (wx.hideLoading(), 200 == t.statusCode) {
                    if (35 != t.data.part.type) {
                        var a = t.data.part.questions[0].audio;
                        a = n.data.url_pre + a, n.audioAction(n.innerAudioContext, a);
                    }
                    if (14 == t.data.part.questions[0].type) for (var e = 0; e < t.data.part.questions[0].answer_show.length; e++) t.data.part.questions[0].answer_show[e] = {
                        con: t.data.part.questions[0].answer_show[e],
                        status: 1
                    };
                    var s = t.data.part.questions[0].description, r = t.data.part.questions[0].hisanswer, o = t.data.part.questions[0].hisanswer_show, d = t.data.part.questions[0].letter_show;
                    if (24 == t.data.part.questions[0].type || 26 == t.data.part.questions[0].type || 29 == t.data.part.questions[0].type) {
                        if (s) for (var u = s.split("^"), h = [], p = 0, c = 0; c < u.length; c++) if (u[c] && h.push(u[c]), 
                        c < u.length - 1) {
                            if (r) {
                                if (24 == t.data.part.questions[0].type || 26 == t.data.part.questions[0].type) var l = {
                                    underline: 1,
                                    answer: d[o[p] - 1]
                                };
                                if (29 == t.data.part.questions[0].type) l = {
                                    underline: 1,
                                    answer: r
                                };
                                h.push(l);
                            } else h.push({
                                underline: 1,
                                answer: ""
                            });
                            p++;
                        }
                        t.data.part.questions[0].descriptionorg = s, t.data.part.questions[0].description = h;
                        var f = t.data.part.questions[0], w = f.description ? f.description : [];
                        n.setData({
                            confirmDesStrArr: w
                        });
                    }
                    var g = [], x = !1, y = !1;
                    if (r && 35 != t.data.part.questions[0].type && 34 != t.data.part.questions[0].type) {
                        if (29 == t.data.part.questions[0].type) {
                            var m = t.data.part.questions[0].answer_show.indexOf(r);
                            -1 != m && g.push(m + 1);
                        } else 23 == t.data.part.questions[0].type || 24 == t.data.part.questions[0].type || 26 == t.data.part.questions[0].type ? (g = o, 
                        t.data.part.questions[0].right_answer_show = []) : g = o;
                        x = !0, y = !0;
                    }
                    var v = "";
                    r && 34 == t.data.part.questions[0].type && (v = r);
                    var A = !1;
                    if (t.data.part.qrid_arr && 35 == t.data.part.questions[0].type) {
                        A = !0;
                        for (var q = 0; q < t.data.part.qrid_arr.length; q++) t.data.part.qrid_arr[q] || (A = !1);
                        w = t.data.part.qrid_arr;
                        n.setData({
                            confirmDesStrArr: w
                        });
                    }
                    var S = !1;
                    r && 30 == t.data.part.questions[0].type && (t.data.part.questions[0].tempFilePath = r, 
                    S = !0), n.setData({
                        part: t.data.part,
                        questions: t.data.part.questions[0],
                        part_type: t.data.part.type,
                        myAnswer: g,
                        right_answer_show: t.data.part.questions[0].right_answer_show,
                        partposition: i,
                        isfinish: x,
                        showcancel: y,
                        one_question_over: !1,
                        nextclicked: !1,
                        part14answer: "",
                        part14answerArr: [],
                        isplayback: S,
                        part35OK: A,
                        part34answer: v
                    });
                } else 101 == t.statusCode && wx.showToast({
                    title: "试题制作中……",
                    icon: "none",
                    duration: 2e3
                });
            },
            fail: function(t) {
                wx.showToast({
                    title: "网络状态不稳定，请稍后尝试。",
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    anwserQuestion: function(t, a, i, e, s, n, r) {
        var o = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, d = this.data.answerQuestionAPI, u = this.data.examresultid;
        app.request({
            url: d,
            method: "POST",
            data: {
                examid: t,
                partid: a,
                questionid: i,
                token: e,
                answer: n,
                score: s,
                examresultid: u,
                qrdid: r
            },
            header: {
                "content-type": "application/x-www-form-urlencoded"
            },
            success: function(t) {
                o && o(t);
            }
        });
    },
    selectOptionPart1: function(t) {
        var a = this.data.isfinish;
        if (!a) {
            var i = this.data.part_type, e = t.currentTarget.dataset.id, s = this.data.myAnswer, n = this.data.right_answer_show;
            if (n.shift(), 0 == n.length && (a = !0), s.push(e), 24 == i || 26 == i || 29 == i) {
                for (var r = this.data.confirmDesStrArr, o = this.data.questions.letter_show[e - 1], d = 0; d < r.length; d++) if (1 == r[d].underline && "" == r[d].answer) {
                    r[d].answer = o;
                    break;
                }
                this.setData({
                    confirmDesStrArr: r
                });
            }
            this.setData({
                showcancel: !0,
                isfinish: a,
                myAnswer: s,
                right_answer_show: n
            });
        }
    },
    selectOptionPart14: function(a) {
        var i = this.data.isfinish;
        if (!i) {
            for (var e = this.data.part14answer, s = this.data.part14answerArr, n = a.currentTarget.dataset.id, r = a.currentTarget.dataset.answer, o = this.data.myAnswer, d = this.data.questions.answer_show, u = 0; u < d.length; u++) u == n - 1 && (d[u].status = 0);
            o.push(n), o.length == d.length && (i = !0), (e = e + " " + r).substring(0, e.length - 1), 
            s[0] = e;
            this.setData(t({
                isfinish: i,
                myAnswer: o,
                part14answer: e,
                part14answerArr: s
            }, "questions.answer_show", d));
        }
    },
    deleteOptionPart1: function(t) {
        var a = this.data.myAnswer, i = this.data.right_answer_show;
        if (a.length > 0) {
            for (var e = 0; e < a.length; e++) i.push(a[e]);
            a = [];
            var s = this.data.part_type;
            if (24 == s || 26 == s || 29 == s) {
                for (var n = this.data.confirmDesStrArr, r = 0; r < n.length; r++) 1 == n[r].underline && (n[r].answer = "");
                this.setData({
                    confirmDesStrArr: n
                });
            }
            this.setData({
                showcancel: !1,
                isfinish: !1,
                myAnswer: a,
                right_answer_show: i
            });
        }
    },
    deleteOptionPart14: function(a) {
        var i = this.data.myAnswer, e = this.data.questions.answer_show;
        i = [];
        for (var s = 0; s < e.length; s++) e[s].status = 1;
        this.setData(t({
            isfinish: !1,
            myAnswer: i,
            part14answer: "",
            part14answerArr: []
        }, "questions.answer_show", e));
    },
    selectOptionPart2: function(t) {
        var a = t.currentTarget.dataset.id, i = this.data.myAnswer;
        i[0] = a;
        var e = this.data.part_type;
        if (29 == e) {
            for (var s = this.data.confirmDesStrArr, n = this.data.questions.answer_show[a - 1], r = 0; r < s.length; r++) if (1 == s[r].underline) {
                s[r].answer = n;
                break;
            }
            this.setData({
                confirmDesStrArr: s
            });
        }
        if (31 == e) {
            var o = this.data.url_pre + this.data.questions.answers_audio_show[a - 1];
            this.audioAction(this.innerAudioContext, o), this.innerAudioContext.play();
        }
        this.setData({
            myAnswer: i,
            isfinish: !0
        });
    },
    audioStart: function(t) {
        var a = t.currentTarget.dataset.audio;
        a = this.data.url_pre + a, this.data.isListening ? this.innerAudioContext.stop() : (this.audioAction(this.innerAudioContext, a), 
        this.innerAudioContext.play());
    },
    audioAction: function(t, a) {
        var i = this;
        if (!this.data.recording) {
            var e = this.data.isWrong, s = t.src;
            this.data.flagSoundRecording && (this.innerAudioContext.obeyMuteSwitch = !1, this.playbackinnerAudioContext.stop()), 
            t.stop(), t.src = a, s == a && t.play(), t.autoplay = !0, t.obeyMuteSwitch = !1, 
            t.onPlay(function() {
                !!i.data.isTip && i.data.isTip;
                i.setData({
                    isListening: !0,
                    flagOriginalSound: !0
                });
            }), t.onEnded(function() {
                i.data.isTip ? i.setData({
                    isTip: !0,
                    finishTip: !0
                }) : i.setData({
                    isListening: !1,
                    flagOriginalSound: !1,
                    isTip: !1
                }), e && i.setData({
                    isWrong: !1
                });
            }), t.onPause(function() {
                i.data.isTip ? i.setData({
                    isTip: !0,
                    finishTip: !0
                }) : i.setData({
                    isListening: !1,
                    flagOriginalSound: !1,
                    isTip: !1
                }), e && i.setData({
                    isWrong: !1
                });
            }), t.onStop(function() {
                i.data.isTip ? i.setData({
                    isTip: !0,
                    finishTip: !0
                }) : i.setData({
                    isListening: !1,
                    flagOriginalSound: !1,
                    isTip: !1
                }), e && i.setData({
                    isWrong: !1
                });
            });
        }
    },
    recordController: function() {
        var t = this, a = this.data.recording, i = this.data.flagSoundRecording;
        if (!this.data.flagOriginalSound) if (a) a = !1, this.setData({
            recording: a
        }), this.recorderManager.stop(); else {
            a = !0, this.setData({
                recording: a
            }), i && this.playbackinnerAudioContext.stop();
            var e = {
                duration: 6e4,
                sampleRate: 44100,
                numberOfChannels: 1,
                encodeBitRate: 192e3,
                format: "mp3",
                frameSize: 50
            };
            setTimeout(function() {
                t.recorderManager.start(e);
            }, 50);
        }
    },
    recordAction: function() {
        var t = this, a = this.data.recording, i = this.data.isplayback;
        this.recorderManager.onStart(function() {}), this.recorderManager.onStop(function(e) {
            console.log(e.tempFilePath), t.data.questions.tempFilePath = e.tempFilePath, i = !0, 
            a = !1;
            t.uploadRecord(e.tempFilePath), t.setData({
                isplayback: i,
                recording: a,
                isfinish: !0
            });
        });
    },
    uploadRecord: function(t) {
        wx.showLoading({
            title: "上传中……",
            mask: !0
        });
        var a = this.data.uploadRecordAPI, i = this.data.recordQiniuUrl, e = this;
        console.log(t), wx.uploadFile({
            url: a,
            filePath: t,
            name: "file",
            header: {
                "content-type": "multipart/form-data"
            },
            success: function(t) {
                var a = JSON.parse(t.data), s = i + a.msg.key;
                e.setData({
                    isfinish: !0,
                    myRecord: s
                }), wx.hideLoading();
            }
        });
    },
    playbackController: function() {
        var t = this.data.flagOriginalSound, a = (this.data.recording, this.data.flagSoundRecording), i = this.data.questions.tempFilePath;
        a ? this.playbackinnerAudioContext.pause() : (t && this.innerAudioContext.stop(), 
        this.playbackAction(i));
    },
    playbackAction: function(t) {
        var a = this, i = this.data.flagSoundRecording;
        this.playbackinnerAudioContext.stop(), this.playbackinnerAudioContext.src = t, this.playbackinnerAudioContext.obeyMuteSwitch = !1, 
        this.playbackinnerAudioContext.play(), this.playbackinnerAudioContext.onPlay(function() {
            i = !0, a.setData({
                flagSoundRecording: i
            });
        }), this.playbackinnerAudioContext.onEnded(function() {
            i = !1, a.setData({
                flagSoundRecording: i
            });
        }), this.playbackinnerAudioContext.onPause(function() {
            a.setData({
                flagSoundRecording: i
            });
        }), this.playbackinnerAudioContext.onStop(function() {
            i = !1, a.setData({
                flagSoundRecording: i
            });
        }), this.playbackinnerAudioContext.onWaiting(function() {}), this.playbackinnerAudioContext.onError(function(t) {
            console.log(t);
        });
    },
    imageLoad: function(t) {
        var a = t.detail.width;
        t.detail.height;
        a = 300, this.setData({
            pximgwidth: a
        });
    },
    part35answer: function(t) {
        var a = t.currentTarget.dataset.index;
        if (a != this.data.part35index) {
            var i = t.changedTouches[0].clientX, e = t.changedTouches[0].clientY, s = wx.getSystemInfoSync(), n = "";
            n += i > s.windowWidth / 2 ? "right:0;" : "left:0;", n += e > s.windowHeight / 2 ? "bottom:70rpx;" : "top:76rpx;", 
            this.setData({
                part35selector_position: n
            }), this.setData({
                part35index: a
            });
        } else this.setData({
            part35index: !1
        });
    },
    part35answerSel: function(a) {
        var i = this, e = this.data.part.answer_arr, s = a.currentTarget.dataset.answer, n = parseInt(a.currentTarget.dataset.score), r = this.data.part.questions, o = r.length, d = this.data.part35index, u = this.data.confirmDesStrArr, h = r[d - 1].id, p = this.data.examid, c = this.data.questionsList[d - 1][0], l = u[d - 1] ? u[d - 1] : "", f = app.globalData.token;
        this.anwserQuestion(p, c, h, f, n, s, l, function(a) {
            if (console.log(a), 200 == a.statusCode) {
                var n;
                if (u[d - 1] = a.data.qrdid, u.length == o) {
                    for (var r = !0, h = 0; h < u.length; h++) u[h] || (r = !1);
                    r && i.setData({
                        part35OK: r
                    });
                }
                e[d - 1] = s, i.setData((t(n = {}, "part.answer_arr", e), t(n, "confirmDesStrArr", u), 
                t(n, "part35index", !1), n));
            }
        });
    },
    part35Next: function(t) {
        for (var a = this.data.partposition, i = this.data.part.id, e = this.data.questionsList, s = 0; s < e.length; s++) if (e[s][0] == i) {
            a = s;
            break;
        }
        var n = this.data.part.questions.length;
        if (a += n, !(this.data.confirmDesStrArr.length < n)) if (a != this.data.count) {
            this.setData({
                confirmDesStrArr: []
            });
            var r = this.data.questionsList[a][0], o = this.data.questionsList[a][1];
            this.getQuestions(r, o, a);
        } else wx.navigateBack();
    },
    part35Pre: function() {
        for (var t = this.data.partposition, a = this.data.part.id, i = this.data.questionsList, e = 0; e < i.length; e++) if (i[e][0] == a) {
            t = e;
            break;
        }
        if ((t -= 1) != this.data.count) {
            this.setData({
                confirmDesStrArr: []
            });
            var s = this.data.questionsList[t][0], n = this.data.questionsList[t][1];
            this.getQuestions(s, n, t);
        } else wx.navigateBack();
    },
    part35AudioAction: function(t, a) {
        var i = this;
        t.src = a, t.play(), t.autoplay = !0, t.obeyMuteSwitch = !1, t.onPlay(function() {
            i.setData({
                part35IsListen: !0
            });
        }), t.onEnded(function() {
            i.setData({
                part35IsListen: !1
            });
        }), t.onPause(function() {
            i.setData({
                part35IsListen: !1
            });
        }), t.onStop(function() {
            i.setData({
                part35IsListen: !1
            });
        });
    },
    part35audioController: function() {
        var t = this.data.part, a = this.data.url_pre + t.audio;
        this.part35AudioContext.src != a ? this.part35AudioAction(this.part35AudioContext, a) : this.data.part35IsListen ? this.part35AudioContext.pause() : this.part35AudioContext.play();
    },
    part34input: function(t) {
        var a = t.currentTarget.dataset.word, i = this.data.part34answer;
        if ("⇦" == a) {
            if (!i) return;
            i = i.substr(0, i.length - 1);
        } else i += a;
        this.setData({
            part34answer: i
        });
    }
});




