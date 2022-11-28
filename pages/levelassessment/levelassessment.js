var t = require("../../@babel/runtime/helpers/defineProperty");

const app = getApp()
Page({
    data: {
        uploadRecordAPI: "https://api.example.com/Vapp/Exam/uploadRecord",
        recordQiniuUrl: "http://resources.example.com/",
        getQuestionsAPI: "https://api.example.com/Vapp/Exam/getQuestion",
        answerQuestionAPI: "https://api.example.com/Vapp/Exam/answerQuestion",
        startTestAPI: "https://api.example.com/Vapp/Exam/startTest",
        jumpAPI: "https://api.example.com/Vapp/Exam/jump",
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
        showquestionsNo: !1,
        showskipbtn: !0
    },
    onLoad: function(t) {
        app.globalData.token;
        0 == app.globalData.token && wx.redirectTo({
            
        }), this.recorderManager = wx.getRecorderManager(), this.recordAction(), this.playbackinnerAudioContext = wx.createInnerAudioContext(), 
        this.part35AudioContext = wx.createInnerAudioContext(), this.playbackAction(), this.innerAudioContext = wx.createInnerAudioContext();
    },
    onReady: function() {
        var t = this;
        wx.getSystemInfo({
            success: function(a) {
                var e = a.windowHeight, i = a.windowWidth;
                e < i && wx.showModal({
                    title: "提示",
                    content: "该版块竖屏显示效果更佳\n推荐竖屏使用哦",
                    confirmText: "我知道了",
                    showCancel: !1,
                    confirmColor: "#1edd14",
                    success: function(t) {
                        t.confirm && console.log("用户点击确定");
                    }
                }), t.setData({
                    windowHeight: e,
                    windowWidth: i
                });
            }
        });
    },
    onShow: function() {
        var t = this, a = app.globalData.token;
        app.request({
            url: this.data.startTestAPI,
            data: {
                token: a.userid
            },
            success: function(a) {
                if (a.statusCode) {
                    var e = a.data.questionsList, i = a.data.examid, s = a.data.examresultid, n = a.data.position;
                    if (1 == a.data.isover) return void wx.redirectTo({
                        url: "/pages/levelassessment/levelassessmentend"
                    });
                    t.setData({
                        examid: i,
                        questionsList: e,
                        examresultid: s,
                        partposition: n
                    });
                    var r = e[n][1], o = e[n][0];
                    t.getQuestions(o, r, n);
                } else wx.showToast({
                    icon: "none",
                    title: a.data.info,
                    duration: 3e3
                }), setTimeout(function() {
                    wx.navigateBack();
                }, 3e3);
            }
        });
    },
    onHide: function() {
        this.innerAudioContext.stop(), this.playbackinnerAudioContext.stop();
    },
    onUnload: function() {
        this.innerAudioContext.destroy(), this.playbackinnerAudioContext.destroy();
    },
    nextQuestion: function() {
        var t = this;
        wx.showLoading({
            title: "加载中……",
            mask: !0
        });
        var a = this.data.nextclicked;
        if (this.setData({
            confirmDesStrArr: [],
            one_question_over: !0,
            nextclicked: !0,
            isfinish: !1
        }), !a) {
            var e = this.data.partposition + 1, i = this.data.examid, s = this.data.questionsList[e - 1][1], n = this.data.questionsList[e - 1][0], r = app.globalData.token, o = this.data.myAnswer, d = this.data.questions.score, u = this.data.questions, h = this.data.myRecord, c = this.data.part14answer, p = this.data.part34answer;
            if (27 == u.type || 29 == u.type || 12 == u.type || 8 == u.type) l = u.answer_show[o[0] - 1]; else if (30 == u.type) l = h, 
            d = null; else if (14 == u.type) l = c; else if (34 == u.type) l = p; else if (31 == u.type) l = o[0]; else {
                for (var l = "", w = 0; w < o.length; w++) l += o[w] + ",";
                l = l.substring(0, l.length - 1);
            }
            this.anwserQuestion(i, n, s, r, d, l, "", function() {
                if (e % 15 == 0) app.request({
                    url: t.data.jumpAPI,
                    data: {
                        token: r,
                        examresultid: t.data.examresultid,
                        examid: i,
                        position: e
                    },
                    success: function(a) {
                        if (a.statusCode) {
                            if (1 == a.data.isover) return void wx.redirectTo({
                                url: "/pages/levelassessment/levelassessmentend"
                            });
                            if (a.data.questionsList) {
                                e = a.data.position;
                                var i = a.data.questionsList[e][0], s = a.data.questionsList[e][1];
                                t.setData({
                                    questionsList: a.data.questionsList,
                                    examresultid: a.data.examresultid,
                                    examid: a.data.examid,
                                    partposition: e
                                });
                            } else i = t.data.questionsList[e][0], s = t.data.questionsList[e][1];
                            t.getQuestions(i, s, e);
                        } else wx.showToast({
                            icon: "none",
                            title: a.data.info
                        });
                    }
                }); else {
                    var a = t.data.questionsList[e][0], s = t.data.questionsList[e][1];
                    t.getQuestions(a, s, e);
                }
            });
        }
    },
    getQuestions: function(t, a, e) {
        var i = this.data.getQuestionsAPI, s = this;
        app.request({
            url: i,
            method: "POST",
            data: {
                partid: t,
                questionid: a,
                version: 2
            },
            header: {
                "content-type": "application/x-www-form-urlencoded"
            },
            success: function(t) {
                if (wx.hideLoading(), 200 == t.statusCode) {
                    if (35 != t.data.part.type) {
                        var a = t.data.part.questions[0].audio;
                        a = s.data.url_pre + a, s.audioAction(s.innerAudioContext, a);
                    }
                    if (14 == t.data.part.questions[0].type) for (var i = 0; i < t.data.part.questions[0].answer_show.length; i++) t.data.part.questions[0].answer_show[i] = {
                        con: t.data.part.questions[0].answer_show[i],
                        status: 1
                    };
                    if (24 == t.data.part.questions[0].type || 26 == t.data.part.questions[0].type || 29 == t.data.part.questions[0].type) {
                        var n = t.data.part.questions[0].description;
                        if (n) for (var r = n.split("^"), o = [], d = 0; d < r.length; d++) r[d] && o.push(r[d]), 
                        d < r.length - 1 && o.push({
                            underline: 1,
                            answer: ""
                        });
                        t.data.part.questions[0].descriptionorg = n, t.data.part.questions[0].description = o;
                        var u = t.data.part.questions[0], h = u.description ? u.description : [];
                        s.setData({
                            confirmDesStrArr: h
                        });
                    }
                    s.setData({
                        part: t.data.part,
                        questions: t.data.part.questions[0],
                        part_type: t.data.part.type,
                        myAnswer: [],
                        right_answer_show: t.data.part.questions[0].right_answer_show,
                        partposition: e,
                        isfinish: !1,
                        one_question_over: !1,
                        nextclicked: !1,
                        part14answer: "",
                        part14answerArr: [],
                        isplayback: !1,
                        part35OK: !1,
                        part34answer: ""
                    });
                } else 101 == t.statusCode && wx.showToast({
                    title: "试题制作中……",
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    anwserQuestion: function(t, a, e, i, s, n, r) {
        var o = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, d = this.data.answerQuestionAPI, u = this.data.examresultid;
        app.request({
            url: d,
            method: "POST",
            data: {
                examid: t,
                partid: a,
                questionid: e,
                token: i,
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
            var e = this.data.part_type, i = t.currentTarget.dataset.id, s = this.data.myAnswer, n = this.data.right_answer_show;
            if (n.shift(), 0 == n.length && (a = !0), s.push(i), 24 == e || 26 == e || 29 == e) {
                for (var r = this.data.confirmDesStrArr, o = this.data.questions.letter_show[i - 1], d = 0; d < r.length; d++) if (1 == r[d].underline && "" == r[d].answer) {
                    r[d].answer = o;
                    break;
                }
                this.setData({
                    confirmDesStrArr: r
                });
            }
            this.setData({
                isfinish: a,
                myAnswer: s,
                right_answer_show: n
            });
        }
    },
    selectOptionPart14: function(a) {
        var e = this.data.isfinish;
        if (!e) {
            for (var i = this.data.part14answer, s = this.data.part14answerArr, n = a.currentTarget.dataset.id, r = a.currentTarget.dataset.answer, o = this.data.myAnswer, d = this.data.questions.answer_show, u = 0; u < d.length; u++) u == n - 1 && (d[u].status = 0);
            o.push(n), o.length == d.length && (e = !0), (i = i + " " + r).substring(0, i.length - 1), 
            s[0] = i;
            this.setData(t({
                isfinish: e,
                myAnswer: o,
                part14answer: i,
                part14answerArr: s
            }, "questions.answer_show", d));
        }
    },
    deleteOptionPart1: function(t) {
        var a = this.data.myAnswer, e = this.data.right_answer_show;
        if (a.length > 0) {
            for (var i = 0; i < a.length; i++) e.push(a[i]);
            a = [];
            var s = this.data.part_type;
            if (24 == s || 26 == s || 29 == s) {
                for (var n = this.data.confirmDesStrArr, r = 0; r < n.length; r++) 1 == n[r].underline && (n[r].answer = "");
                this.setData({
                    confirmDesStrArr: n
                });
            }
            this.setData({
                isfinish: !1,
                myAnswer: a,
                right_answer_show: e
            });
        }
    },
    deleteOptionPart14: function(a) {
        var e = this.data.myAnswer, i = this.data.questions.answer_show;
        e = [];
        for (var s = 0; s < i.length; s++) i[s].status = 1;
        this.setData(t({
            isfinish: !1,
            myAnswer: e,
            part14answer: "",
            part14answerArr: []
        }, "questions.answer_show", i));
    },
    selectOptionPart2: function(t) {
        var a = t.currentTarget.dataset.id, e = this.data.myAnswer;
        e[0] = a;
        var i = this.data.part_type;
        if (29 == i) {
            for (var s = this.data.confirmDesStrArr, n = this.data.questions.answer_show[a - 1], r = 0; r < s.length; r++) if (1 == s[r].underline) {
                s[r].answer = n;
                break;
            }
            this.setData({
                confirmDesStrArr: s
            });
        }
        if (31 == i) {
            var o = this.data.url_pre + this.data.questions.answers_audio_show[a - 1];
            this.audioAction(this.innerAudioContext, o), this.innerAudioContext.play();
        }
        this.setData({
            myAnswer: e,
            isfinish: !0
        });
    },
    audioStart: function(t) {
        var a = t.currentTarget.dataset.audio;
        a = this.data.url_pre + a, this.data.isListening ? this.innerAudioContext.stop() : (this.audioAction(this.innerAudioContext, a), 
        console.log(this.innerAudioContext), this.innerAudioContext.play());
    },
    audioAction: function(t, a) {
        var e = this;
        if (!this.data.recording) {
            var i = this.data.isWrong, s = t.src;
            this.data.flagSoundRecording && (this.innerAudioContext.obeyMuteSwitch = !1, this.playbackinnerAudioContext.stop()), 
            t.stop(), t.src = a, s == a && t.play(), t.autoplay = !0, t.obeyMuteSwitch = !1, 
            t.onPlay(function() {
                !!e.data.isTip && e.data.isTip;
                e.setData({
                    isListening: !0,
                    flagOriginalSound: !0
                });
            }), t.onEnded(function() {
                e.data.isTip ? e.setData({
                    isTip: !0,
                    finishTip: !0
                }) : e.setData({
                    isListening: !1,
                    flagOriginalSound: !1,
                    isTip: !1
                }), i && e.setData({
                    isWrong: !1
                });
            }), t.onPause(function() {
                e.data.isTip ? e.setData({
                    isTip: !0,
                    finishTip: !0
                }) : e.setData({
                    isListening: !1,
                    flagOriginalSound: !1,
                    isTip: !1
                }), i && e.setData({
                    isWrong: !1
                });
            }), t.onStop(function() {
                e.data.isTip ? e.setData({
                    isTip: !0,
                    finishTip: !0
                }) : e.setData({
                    isListening: !1,
                    flagOriginalSound: !1,
                    isTip: !1
                }), i && e.setData({
                    isWrong: !1
                });
            });
        }
    },
    recordController: function() {
        var t = this, a = this.data.recording, e = this.data.flagSoundRecording;
        if (!this.data.flagOriginalSound) if (a) a = !1, this.setData({
            recording: a
        }), this.recorderManager.stop(); else {
            a = !0, this.setData({
                recording: a
            }), e && this.playbackinnerAudioContext.stop();
            var i = {
                duration: 6e4,
                sampleRate: 44100,
                numberOfChannels: 1,
                encodeBitRate: 192e3,
                format: "mp3",
                frameSize: 50
            };
            setTimeout(function() {
                t.recorderManager.start(i);
            }, 50);
        }
    },
    recordAction: function() {
        var t = this, a = this.data.recording, e = this.data.isplayback;
        this.recorderManager.onStart(function() {}), this.recorderManager.onStop(function(i) {
            console.log(i.tempFilePath), t.data.questions.tempFilePath = i.tempFilePath, e = !0, 
            a = !1;
            t.uploadRecord(i.tempFilePath), t.setData({
                isplayback: e,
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
        var a = this.data.uploadRecordAPI, e = this.data.recordQiniuUrl, i = this;
        console.log(t), wx.uploadFile({
            url: a,
            filePath: t,
            name: "file",
            header: {
                "content-type": "multipart/form-data"
            },
            success: function(t) {
                var a = JSON.parse(t.data), s = e + a.msg.key;
                i.setData({
                    isfinish: !0,
                    myRecord: s
                }), wx.hideLoading();
            }
        });
    },
    playbackController: function() {
        var t = this.data.flagOriginalSound, a = (this.data.recording, this.data.flagSoundRecording), e = this.data.questions.tempFilePath;
        a ? this.playbackinnerAudioContext.pause() : (t && this.innerAudioContext.stop(), 
        this.playbackAction(e));
    },
    playbackAction: function(t) {
        var a = this, e = this.data.flagSoundRecording;
        this.playbackinnerAudioContext.stop(), this.playbackinnerAudioContext.src = t, this.playbackinnerAudioContext.obeyMuteSwitch = !1, 
        this.playbackinnerAudioContext.play(), this.playbackinnerAudioContext.onPlay(function() {
            e = !0, a.setData({
                flagSoundRecording: e
            });
        }), this.playbackinnerAudioContext.onEnded(function() {
            e = !1, a.setData({
                flagSoundRecording: e
            });
        }), this.playbackinnerAudioContext.onPause(function() {
            a.setData({
                flagSoundRecording: e
            });
        }), this.playbackinnerAudioContext.onStop(function() {
            e = !1, a.setData({
                flagSoundRecording: e
            });
        }), this.playbackinnerAudioContext.onWaiting(function() {}), this.playbackinnerAudioContext.onError(function(t) {
            console.log(t);
        });
    },
    imageLoad: function(t) {
        var a = t.detail.width;
        a = t.detail.height / a > 2 / 3 ? 200 : 300, this.setData({
            pximgwidth: a
        });
    },
    part35answer: function(t) {
        var a = t.currentTarget.dataset.index;
        if (a != this.data.part35index) {
            var e = t.changedTouches[0].clientX, i = t.changedTouches[0].clientY, s = wx.getSystemInfoSync(), n = "";
            n += e > s.windowWidth / 2 ? "right:0;" : "left:0;", n += i > s.windowHeight / 2 ? "bottom:70rpx;" : "top:76rpx;", 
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
        var e = this, i = this.data.part.answer_arr, s = a.currentTarget.dataset.answer, n = parseInt(a.currentTarget.dataset.score), r = this.data.part.questions, o = r.length, d = this.data.part35index, u = this.data.confirmDesStrArr, h = r[d - 1].id, c = this.data.examid, p = this.data.questionsList[d - 1][0], l = u[d - 1] ? u[d - 1] : "", w = app.globalData.token;
        this.anwserQuestion(c, p, h, w, n, s, l, function(a) {
            if (console.log(a), 200 == a.statusCode) {
                var n;
                if (u[d - 1] = a.data.qrdid, u.length == o) {
                    for (var r = !0, h = 0; h < u.length; h++) u[h] || (r = !1);
                    r && e.setData({
                        part35OK: r
                    });
                }
                i[d - 1] = s, e.setData((t(n = {}, "part.answer_arr", i), t(n, "confirmDesStrArr", u), 
                t(n, "part35index", !1), n));
            }
        });
    },
    part35Next: function(t) {
        var a = this, e = this.data.examid, i = this.data.part.questions.length, s = i + (s = this.data.partposition);
        if (!(this.data.confirmDesStrArr.length < i)) if (s % 15 == 0) app.request({
            url: this.data.jumpAPI,
            data: {
                token: app.globalData.token,
                examresultid: this.data.examresultid,
                examid: e,
                position: s
            },
            success: function(t) {
                if (console.log(t), t.statusCode) {
                    if (1 == t.data.isover) return void wx.redirectTo({
                        url: "/pages/levelassessment/levelassessmentend"
                    });
                    if (t.data.questionsList) {
                        s = t.data.position;
                        var e = t.data.questionsList[s][0], i = t.data.questionsList[s][1];
                        a.setData({
                            questionsList: t.data.questionsList,
                            examresultid: t.data.examresultid,
                            examid: t.data.examid,
                            partposition: s
                        });
                    } else e = a.data.questionsList[s][0], i = a.data.questionsList[s][1];
                    a.setData({
                        confirmDesStrArr: []
                    }), a.getQuestions(e, i, s);
                } else wx.showToast({
                    icon: "none",
                    title: t.data.info
                });
            }
        }); else {
            var n = this.data.questionsList[s][0], r = this.data.questionsList[s][1];
            this.setData({
                confirmDesStrArr: []
            }), this.getQuestions(n, r, s);
        }
    },
    part35AudioAction: function(t, a) {
        var e = this;
        t.src = a, t.play(), t.autoplay = !0, t.obeyMuteSwitch = !1, t.onPlay(function() {
            e.setData({
                part35IsListen: !0
            });
        }), t.onEnded(function() {
            e.setData({
                part35IsListen: !1
            });
        }), t.onPause(function() {
            e.setData({
                part35IsListen: !1
            });
        }), t.onStop(function() {
            e.setData({
                part35IsListen: !1
            });
        });
    },
    part35audioController: function() {
        var t = this.data.part, a = this.data.url_pre + t.audio;
        this.part35AudioContext.src != a ? this.part35AudioAction(this.part35AudioContext, a) : this.data.part35IsListen ? this.part35AudioContext.pause() : this.part35AudioContext.play();
    },
    part34input: function(t) {
        var a = t.currentTarget.dataset.word, e = this.data.part34answer;
        if ("⇦" == a) {
            if (!e) return;
            e = e.substr(0, e.length - 1);
        } else e += a;
        this.setData({
            part34answer: e
        });
    },
    skipQuestion: function() {
        this.setData({
            myAnswer: [ 0 ]
        }), this.nextQuestion();
    }
});





