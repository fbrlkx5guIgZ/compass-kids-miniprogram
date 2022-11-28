var t, a, i, e, n, s = require("../../@babel/runtime/helpers/defineProperty"), o = getApp();

const app = getApp()
Page({
    data: {
        nowpercent: 0,
        playpreicon: "/static/playpre_white.png",
        playicon: "/static/play_white.png",
        pauseicon: "/static/pause_white.png",
        waiticon: "/static/wait.gif",
        playnexticon: "/static/playnext_white.png",
        listicon: "/static/playlist_white.png",
        play_btn: "/static/play_white.png",
        dakaAudio: "https://resources.example.com/FkDzXN3Y0o8wFNXJM-PYZYcjRvJH",
        showplaylist: !1,
        pageindex: 10,
        looplist: [ {
            type: 1,
            icon: "/static/listloop_white.png"
        }, {
            type: 2,
            icon: "/static/oneloop_white.png"
        } ],
        loopindex: 0,
        intevalList: [ {
            name: "不定时",
            times: 0
        }, {
            name: "15分钟后停止",
            times: 900
        }, {
            name: "30分钟后停止",
            times: 1800
        }, {
            name: "60分钟后停止",
            times: 3600
        }, {
            name: "90分钟后停止",
            times: 5400
        } ],
        intevalindex: 0,
        playlist: [],
        catelist: [],
        playindex: 0,
        coverRotate: !1,
        audioCurrentTime: "--:--",
        audioDurationTime: "--:--",
        audioDuration: 0,
        audioCurrent: 0,
        isPlaying: !1,
        isWaiting: !1,
        istouchprogress: !1,
        showlist: [],
        showlistTitle: "播放列表",
        listenTime: 0,
        listenTimeStr: "00:00:00",
        listenSumTime: 0,
        showintevallist: !1,
        isinted: !1,
        isnew: !1,
        today: ""
    },
    onLoad: function(t) {
        (app.globalData.token || []).length;
        var a = wx.getSystemInfoSync();
        this.setData({
            windowWidth: a.windowWidth,
            windowHeight: a.windowHeight,
            Ratio: a.windowWidth / 750
        }), this.animationlist = wx.createAnimation({
            duration: 300
        }), this.BackgroundAudioManager = wx.getBackgroundAudioManager(), o.globalData.BackgroundAudioManager = this.BackgroundAudioManager, 
        this.audioManager();
    },
    onReady: function() {
        var t = this, a = this.data.Ratio;
        wx.createSelectorQuery().in(this).select(".progress-box").boundingClientRect(function(i) {
            t.setData({
                progressLeft: i.left / a
            });
        }).exec();
    },
    onShow: function() {
        var a = this;
        if (console.log("页面渲染"), console.log(this.data.playlist), !1 === this.BackgroundAudioManager.paused && this.setData({
            isPlaying: !0,
            coverRotate: !0
        }), this.BackgroundAudioManager.src) return this.setData(o.globalData.playSaveData, function() {
            a.data.isPlaying && (clearInterval(t), i = !1, a.setListenTimeIntevel());
        }), void this.setData({
            audioCurrentTime: this.forMateAudioTime(this.BackgroundAudioManager.currentTime),
            audioDurationTime: this.forMateAudioTime(this.BackgroundAudioManager.duration),
            audioDuration: this.BackgroundAudioManager.duration,
            audioCurrent: this.BackgroundAudioManager.currentTime,
            nowpercent: this.forMateAudioProgress(this.BackgroundAudioManager.duration, this.BackgroundAudioManager.currentTime)
        });
        var n = app.globalData.token || [];
        this.data.userid == n.userid && this.data.isnew || (console.log(n), 0 == n.length && (n.userid = 0), 
        app.request({
            url: "https://api.example.com/Vapp/Player/getUserSongList",
            data: {
                token: n.userid
            },
            success: function(t) {
                var i = t.data.data;
                i.length > 1 && a.setData({
                    playlist: i[1].cateitemlist[0].playlist,
                    playindex: 0
                }, function() {
                    a.BackgroundAudioManager.src = a.data.playlist[a.data.playindex].audiourl, a.BackgroundAudioManager.title = a.data.playlist[a.data.playindex].name;
                }), a.setData({
                    catelist: i,
                    isnew: !0
                });
            }
        })), app.request({
            url: "https://api.example.com/Vapp/Player/getPlayTime",
            data: {
                token: n.userid
            },
            success: function(t) {
                if (200 == t.statusCode) {
                    var i = t.data.times, s = t.data.sumtimesStr;
                    e = 1 == t.data.inteflg, a.setData({
                        isinted: e,
                        listenSumTime: s,
                        today: t.data.day
                    }), (i > a.data.listenTime || a.data.userid != n.userid) && a.setData({
                        token: n.userid,
                        listenTime: i,
                        listenTimeStr: a.forMateListenTime(i)
                    });
                }
            }
        });
    },
    onHide: function() {
        var t = this.data;
        o.globalData.playSaveData = t;
    },
    onUnload: function() {
        this.uploadTimes();
        var t = this.data;
        o.globalData.playSaveData = t;
    },
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {
        return {
            title: "灵耳朵-每日听"
        };
    },
    touchprogressstart: function(t) {
        this.setData({
            istouchprogress: !0
        });
        var a = this.data.Ratio, i = (t.changedTouches[0].pageX / a - this.data.progressLeft) / 5;
        i > 100 ? i = 100 : i < 0 && (i = 0), this.setData({
            nowpercent: i,
            audioCurrentTime: this.forMateAudioTime(this.data.audioDuration * i / 100)
        });
    },
    touchprogressstartmove: function(t) {
        t.changedTouches[0].pageX;
        var a = this.data.Ratio, i = (t.changedTouches[0].pageX / a - this.data.progressLeft) / 5;
        i > 100 ? i = 100 : i < 0 && (i = 0), this.setData({
            nowpercent: i,
            audioCurrentTime: this.forMateAudioTime(this.data.audioDuration * i / 100)
        });
    },
    touchprogressend: function(a) {
        a.changedTouches[0].pageX;
        var e = this.data.Ratio, n = (a.changedTouches[0].pageX / e - this.data.progressLeft) / 5;
        n > 100 ? n = 100 : n < 0 && (n = 0), this.setData({
            nowpercent: n,
            audioCurrentTime: this.forMateAudioTime(this.data.audioDuration * n / 100),
            istouchprogress: !1
        }), clearInterval(t), i = !1, this.BackgroundAudioManager.seek(this.data.audioDuration * n / 100);
    },
    listin: function() {
        this.animationlist.bottom("0").step(), this.setData({
            showplaylist: !0,
            animationlist: this.animationlist.export()
        });
    },
    listout: function() {
        this.animationlist.bottom("-100%").step(), this.setData({
            showplaylist: !1,
            animationlist: this.animationlist.export()
        });
    },
    listAction: function() {
        this.setData({
            showlistTitle: "播放列表",
            showlist: this.data.playlist
        }), this.listin();
    },
    cateListControl: function(t) {
        var a = t.currentTarget.dataset.cateid, i = t.currentTarget.dataset.cateitemid;
        this.setData({
            pageindex: 10,
            showlistTitle: this.data.catelist[a].cateitemlist[i].cateitemtitle,
            showlist: this.data.catelist[a].cateitemlist[i].playlist
        }), this.listin();
    },
    playPre: function() {
        this.BackgroundAudioManager.stop(), this.playInit();
        var t = this.data.playindex;
        (t = --t) < 0 && (t = this.data.playlist.length - 1), this.setData({
            playindex: t
        }), this.BackgroundAudioManager.src = this.data.playlist[this.data.playindex].audiourl, 
        this.BackgroundAudioManager.title = this.data.playlist[this.data.playindex].name, 
        this.BackgroundAudioManager.play();
    },
    playNext: function() {
        this.BackgroundAudioManager.stop(), this.playInit();
        var t = this.data.playindex;
        (t = ++t) >= this.data.playlist.length && (t = 0), this.setData({
            playindex: t
        }), this.BackgroundAudioManager.src = this.data.playlist[this.data.playindex].audiourl, 
        this.BackgroundAudioManager.title = this.data.playlist[this.data.playindex].name, 
        this.BackgroundAudioManager.play();
    },
    rePlay: function() {
        this.BackgroundAudioManager.stop(), this.setData({
            coverRotate: !1,
            audioCurrentTime: "00:00",
            audioCurrent: 0,
            nowpercent: 0
        }), this.BackgroundAudioManager.src = this.data.playlist[this.data.playindex].audiourl, 
        this.BackgroundAudioManager.title = this.data.playlist[this.data.playindex].name, 
        this.BackgroundAudioManager.play();
    },
    loopSwitch: function() {
        var t = ++this.data.loopindex;
        t >= this.data.looplist.length && (t = 0), this.setData({
            loopindex: t
        }), 1 == this.data.looplist[t].type ? wx.showToast({
            icon: "none",
            title: "已切换到列表循环模式"
        }) : wx.showToast({
            icon: "none",
            title: "已切换到单曲循环模式"
        });
    },
    playControl: function() {
        this.data.isPlaying ? this.BackgroundAudioManager.pause() : (this.BackgroundAudioManager.src || (this.BackgroundAudioManager.src = this.data.playlist[this.data.playindex].audiourl, 
        this.BackgroundAudioManager.title = this.data.playlist[this.data.playindex].name), 
        this.BackgroundAudioManager.play());
    },
    listPlayControl: function(t) {
        var a = t.currentTarget.dataset.index;
        if (this.data.showlist[a].id != this.data.playlist[this.data.playindex].id) {
            this.BackgroundAudioManager.stop(), this.playInit(), this.setData({
                playindex: a
            }), this.BackgroundAudioManager.src = this.data.showlist[a].audiourl, this.BackgroundAudioManager.title = this.data.showlist[a].name, 
            this.BackgroundAudioManager.play();
            var i = this.data.playlist, e = this.data.showlist;
            e.filter(function(t) {
                return -1 === i.indexOf(t);
            }).length > 0 && this.setData({
                playlist: e
            });
        }
    },
    audioManager: function() {
        var a = this;
        this.BackgroundAudioManager.onCanplay(function(t) {
            console.log("可以播放暂停未设置");
        }), this.BackgroundAudioManager.onPlay(function(t) {
            console.log("play 开始播放"), a.setListenTimeIntevel(), a.setData({
                isPlaying: !0,
                coverRotate: !0,
                play_btn: a.data.pauseicon
            });
        }), this.BackgroundAudioManager.onPause(function(e) {
            console.log("pause 暂停播放"), i = !1, clearInterval(t), a.uploadTimes(), o.globalData.listenTime = a.data.listenTime, 
            a.setData({
                isPlaying: !1,
                play_btn: a.data.playicon
            });
        }), this.BackgroundAudioManager.onError(function(e) {
            console.log("error 播放出错"), i = !1, clearInterval(t), a.uploadTimes(), o.globalData.listenTime = a.data.listenTime, 
            a.setData({
                isPlaying: !1,
                play_btn: a.data.playicon
            });
        }), this.BackgroundAudioManager.onEnded(function(e) {
            console.log("end 播放结束"), i = !1, clearInterval(t), a.uploadTimes(), o.globalData.listenTime = a.data.listenTime, 
            1 == a.data.looplist[a.data.loopindex].type ? a.playNext() : a.rePlay();
        }), this.BackgroundAudioManager.onSeeked(function(t) {
            console.log("跳转结束");
        }), this.BackgroundAudioManager.onSeeking(function(t) {
            console.log("跳转中");
        }), this.BackgroundAudioManager.onStop(function(e) {
            console.log("stop 停止播放"), i = !1, clearInterval(t), a.uploadTimes(), o.globalData.listenTime = a.data.listenTime, 
            a.setData({
                isPlaying: !1,
                coverRotate: !1,
                play_btn: a.data.playicon
            });
        }), this.BackgroundAudioManager.onTimeUpdate(function() {
            a.data.istouchprogress || a.setData({
                audioDuration: a.BackgroundAudioManager.duration,
                audioCurrent: a.BackgroundAudioManager.currentTime,
                audioDurationTime: a.forMateAudioTime(a.BackgroundAudioManager.duration),
                audioCurrentTime: a.forMateAudioTime(a.BackgroundAudioManager.currentTime),
                nowpercent: a.forMateAudioProgress(a.BackgroundAudioManager.duration, a.BackgroundAudioManager.currentTime)
            });
        }), this.BackgroundAudioManager.onWaiting(function(t) {
            console.log("waiting 暂停播放");
        });
    },
    forMateAudioTime: function(t) {
        var a = Math.floor(t / 60), i = Math.ceil(t % 60);
        return a / 10 < 1 && (a = "0" + a), i / 10 < 1 && (i = "0" + i), a + ":" + i;
    },
    forMateAudioProgress: function(t, a) {
        return a / t * 100;
    },
    playInit: function() {
        this.setData({
            audioCurrentTime: "--:--",
            audioDurationTime: "--:--",
            audioDuration: 0,
            audioCurrent: 0,
            nowpercent: 0,
            coverRotate: !1
        });
    },
    uploadTimes: function() {
        app.request({
            url: "https://api.example.com/Vapp/Player/setPlayTime",
            data: {
                token: this.data.userid,
                times: this.data.listenTime
            },
            success: function(t) {
                200 != t.statusCode && wx.showToast({
                    icon: "none",
                    title: t.data.msg
                });
            }
        });
    },
    setListenTimeIntevel: function() {
        var a = this;
        if (console.log("定时器运行标志:" + i), !i) {
            i = !0;
            app.globalData.token;
            t = setInterval(function() {
                if (new Date().getTime() - 1e3 * a.data.today >= 8639e4) return a.uploadTimes(), 
                void a.setData({
                    listenTime: 0,
                    listenTimeStr: a.forMateListenTime(0),
                    today: a.data.today + 86400
                });
                a.setData({
                    listenTime: ++a.data.listenTime,
                    listenTimeStr: a.forMateListenTime(a.data.listenTime)
                });
            }, 1e3);
        }
    },
    forMateListenTime: function(t) {
        var a = Math.floor(t / 3600), i = Math.floor(t / 60), e = Math.ceil(t % 60);
        return a / 10 < 1 && (a = "0" + a), i >= 60 && (i %= 60), i / 10 < 1 && (i = "0" + i), 
        e / 10 < 1 && (e = "0" + e), a + ":" + i + ":" + e;
    },
    collect: function() {
        var t = this, a = this.data.playindex;
        this.setData(s({}, "playlist[" + a + "].collect", 1));
        var i = this.data.playlist[this.data.playindex].id;
        app.request({
            url: "https://api.example.com/Vapp/Player/collect",
            data: {
                token: this.data.userid,
                songid: i
            },
            success: function(i) {
                if (200 == i.statusCode) {
                    var e = i.data.data;
                    t.setData(s({}, "catelist[0].cateitemlist", e)), wx.showToast({
                        icon: "none",
                        title: "已添加到我的收藏"
                    });
                } else 404 == i.statusCode && t.setData(s({}, "playlist[" + a + "].collect", 0));
            }
        });
    },
    cancelcollect: function() {
        var t = this, a = this.data.playindex;
        this.setData(s({}, "playlist[" + a + "].collect", 0));
        var i = this.data.playlist[this.data.playindex].id;
        app.request({
            url: "https://api.example.com/Vapp/Player/collect",
            data: {
                token: this.data.userid,
                songid: i
            },
            success: function(i) {
                if (200 == i.statusCode) {
                    var e = i.data.data;
                    t.setData(s({}, "catelist[0].cateitemlist", e)), wx.showToast({
                        icon: "none",
                        title: "已从我的收藏中移除"
                    });
                } else 404 == i.statusCode && t.setData(s({}, "playlist[" + a + "].collect", 1));
            }
        });
    },
    showIntevalList: function() {
        this.animationlist.bottom(0).step(), this.setData({
            showintevallist: !0,
            animationintevallist: this.animationlist.export()
        });
    },
    hideIntevalList: function() {
        this.animationlist.bottom("-560rpx").step(), this.setData({
            showintevallist: !1,
            animationintevallist: this.animationlist.export()
        });
    },
    selectInteval: function(t) {
        var i = this, e = t.currentTarget.dataset.index;
        if (e != this.data.intevalindex) {
            if (0 == this.data.intevalList[e].times) clearTimeout(a); else {
                var n = 1e3 * this.data.intevalList[e].times;
                a = setTimeout(function() {
                    !1 === i.BackgroundAudioManager.paused && (i.BackgroundAudioManager.stop(), i.setData({
                        intevalindex: 0
                    }));
                }, n);
            }
            this.setData({
                intevalindex: e
            }), this.hideIntevalList();
        }
    },
    synchroUserList: function() {
        var t = this;
        n || (n = !0, app.request({
            url: "https://api.example.com/Vapp/Player/synchroUserSongList",
            data: {
                token: this.data.userid
            },
            success: function(a) {
                if (n = !1, 200 == a.statusCode) {
                    var i = a.data.data;
                    t.setData({
                        catelist: i
                    }), wx.showToast({
                        icon: "none",
                        title: a.data.msg
                    });
                } else wx.showToast({
                    icon: "none",
                    title: a.data.msg
                });
            },
            fail: function() {
                n = !1;
            }
        }));
    },
    inteClose: function() {
        this.setData({
            inteNotice: !1
        });
    },
    loadmore: function() {
        var t = this.data.pageindex, a = this.data.showlist;
        (t += 10) >= a.length && (t = a.length), this.setData({
            pageindex: t
        });
    },
    daka: function() {}
});

