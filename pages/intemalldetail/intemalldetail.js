var e, t = require("../../@babel/runtime/helpers/defineProperty"), a = !1, i = !1;

const app = getApp()
Page({
    data: {
        eIndex: 0,
        showPart: !0,
        showExplainPart: !0,
        showTargetPart: !0,
        levelIndex: 0,
        atypeIndex: 999,
        duration: 0,
        currentTime: 0,
        times: 0,
        relationlist: []
    },
    onLoad: function(e) {
        var t = e.pid;
        this.setData({
            pid: t
        }), e.eIndex && (i = !0, this.setData({
            eIndex: e.eIndex,
            progress: parseInt(e.progress)
        })), e.levelIndex && this.setData({
            levelIndex: e.levelIndex
        });
    },
    onReady: function() {},
    onShow: function() {
        var e = this;
        this.myvideo = wx.createVideoContext("myvideo");
        var t = app.globalData.token || null;
        if (t) {
            var a = wx.getStorageSync("freeInfo");
            if (a.open) var s = a.episode; else s = 0;
            this.setData({
                token: t.userid,
                freeepisode: s
            });
            var n = this.data.pid;
            app.request({
                url: "https://api.example.com/Vapp/VideoLibrary/getElist",
                data: {
                    token: t.userid,
                    pid: n
                },
                success: function(t) {
                    if (200 == t.statusCode) {
                        var a = t.data.elist, s = t.data.sum, n = t.data.seriesinfo;
                        if (e.data.levelIndex) r = e.data.levelIndex; else var r = t.data.levelIndex;
                        var o = t.data.userInte, d = t.data.seriesinfo.atype, l = t.data.relationlist, c = t.data.times;
                        if (e.setData({
                            elist: a,
                            myinte: o,
                            sumprice: s,
                            seriesinfo: n,
                            levelIndex: r,
                            relationlist: l,
                            times: c
                        }), i) u = e.data.eIndex, h = e.data.progress; else var u = t.data.eIndex, h = t.data.progress;
                        e.setData({
                            eIndex: u
                        }), h > 0 && (e.myvideo.seek(parseInt(h)), e.myvideo.play()), e.getSeletctor(function(t) {
                            for (var a = t.data.atypearray, i = 999, s = 0; s < a.length; s++) if (d == a[s]) {
                                i = s;
                                break;
                            }
                            e.setData({
                                atypeIndex: i
                            });
                        });
                    }
                }
            });
        } else wx.navigateTo({
            
        });
    },
    onHide: function() {
        this.pauseIntval(), this.updatePalyRecord();
    },
    onUnload: function() {
        this.pauseIntval(), this.updatePalyRecord();
    },
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {
        return {
            title: this.data.seriesinfo.cname
        };
    },
    eSelectorChange: function(e) {
        var t = this.data.eIndex, a = (this.data.elist, e.currentTarget.dataset.index);
        a != t && (this.myvideo.stop(), this.setData({
            eIndex: a
        }));
    },
    unlockAll: function() {
        var e = this, t = parseInt(this.data.myinte), a = parseInt(this.data.sumprice);
        t < a ? wx.showToast({
            title: "积分不足",
            icon: "none"
        }) : wx.showModal({
            title: "积分消费通知",
            content: "将花费" + a + "积分解锁本系列全部视频\n是否继续?",
            success: function(i) {
                if (i.confirm) {
                    var s = e.data.pid, n = e.data.userid;
                    app.request({
                        url: "https://api.example.com/Vapp/Integral/unlockAll",
                        data: {
                            pid: s,
                            token: n
                        },
                        success: function(i) {
                            if (200 == i.statusCode) {
                                for (var s = e.data.elist, n = 0; n < s.length; n++) s[n].lock = 1;
                                t -= a;
                                var r = app.globalData.token;
                                r.integral = t, wx.setStorageSync("session", r), e.setData({
                                    elist: s,
                                    myinte: t,
                                    sumprice: 0
                                });
                            } else wx.showToast({
                                title: i.data.msg,
                                icon: "none"
                            });
                        }
                    });
                } else if (i.cancel) return void console.log("用户点击取消");
            }
        });
    },
    unlockThis: function() {
        var e = this, a = this.data.eIndex, i = this.data.elist[a].id, s = parseInt(this.data.elist[a].price), n = this.data.userid, r = parseInt(this.data.myinte);
        r < s ? wx.showToast({
            title: "积分不足",
            icon: "none"
        }) : wx.showModal({
            title: "积分消费通知",
            content: "将花费" + s + "积分解锁本集\n是否继续?",
            success: function(o) {
                if (o.confirm) app.request({
                    url: "https://api.example.com/Vapp/Integral/unlockOne",
                    data: {
                        eid: i,
                        token: n
                    },
                    success: function(i) {
                        if (200 == i.statusCode) {
                            var n, o = parseInt(e.data.sumprice);
                            r -= s, o -= s;
                            var d = app.globalData.token;
                            d.integral = r, wx.setStorageSync("session", d), e.setData((t(n = {}, "elist[" + a + "].lock", 1), 
                            t(n, "myinte", r), t(n, "sumprice", o), n));
                        } else wx.showToast({
                            title: i.data.msg,
                            icon: "none"
                        });
                    }
                }); else if (o.cancel) return void console.log("用户点击取消");
            }
        });
    },
    playEnd: function() {
        var e = this;
        this.pauseIntval(), this.updatePalyRecord(1);
        var t = this.data.eIndex, a = this.data.elist, i = this.data.freeepisode, s = parseInt(t) + 1;
        a.length > s ? "1" == a[s].lock || i > s || "0" == a[s].price ? this.setData({
            eIndex: s
        }, function() {
            e.myvideo.play();
        }) : (this.myvideo.exitFullScreen(), this.setData({
            eIndex: s
        })) : this.getNextSeriesId(function(t) {
            200 == t.statusCode && e.setData({
                pid: t.data.pid,
                eIndex: 0
            }, function() {
                e.onShow();
            });
        });
    },
    showPart: function(e) {
        var t = this.data.showPart;
        this.setData({
            showPart: !t
        });
    },
    showExplainPart: function(e) {
        var t = this.data.showExplainPart;
        this.setData({
            showExplainPart: !t
        });
    },
    showTargetPart: function(e) {
        var t = this.data.showTargetPart;
        this.setData({
            showTargetPart: !t
        });
    },
    getNextSeriesId: function(e) {
        var t = this.data.pid;
        app.request({
            url: "https://api.example.com/Vapp/VideoLibrary/getNextSeriesId",
            data: {
                pid: t
            },
            success: function(t) {
                e(t);
            }
        });
    },
    getSeletctor: function() {
        var e = this, t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "", a = this.data.levelIndex;
        app.request({
            url: "https://api.example.com/Vapp/VideoLibrary/getVideoLibrarySelector",
            data: {
                level: a
            },
            success: function(a) {
                t && t(a);
                var i = a.data.atypearray, s = a.data.levelarray, n = a.data.freearray;
                wx.setStorageSync("freeInfo", n), e.setData({
                    atypeSelect: i,
                    levelSelect: s,
                    freeInfo: n
                });
            }
        });
    },
    levelSelectorChange: function(e) {
        var t = this, a = e.currentTarget.dataset.index;
        this.setData({
            levelIndex: a
        }, function() {
            t.getSeletctor();
        });
    },
    atypeSelectorChange: function(e) {
        var t = e.currentTarget.dataset.index, a = this.data.levelIndex;
        wx.redirectTo({
            url: "/pages/videoLibrary?levelIndex=" + a + "&atypeIndex=" + t
        });
    },
    videoPause: function(e) {
        this.pauseIntval(), this.updatePalyRecord();
    },
    videoTimeUpdate: function(e) {
        this.startIntval();
        var t = parseInt(e.detail.duration) ? parseInt(e.detail.duration) : 0, a = parseInt(e.detail.currentTime);
        this.setData({
            duration: t,
            currentTime: a
        });
    },
    updatePalyRecord: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0, t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, a = this.data.elist, i = this.data.eIndex, s = this.data.userid, n = this.data.pid, r = a[i].id, o = this.data.duration, d = this.data.currentTime, l = this.data.times;
        app.request({
            url: "https://api.example.com/Vapp/VideoLibrary/insertOrupdateRecord",
            data: {
                token: s,
                sid: n,
                vid: r,
                duration: o,
                progress: d,
                times: l,
                isend: e
            },
            success: function(e) {
                t && t(e);
            }
        });
    },
    playRelationVideo: function(e) {
        var t = this, a = e.currentTarget.dataset.id;
        this.setData({
            pid: a
        }, function() {
            t.onShow();
        });
    },
    startIntval: function() {
        var t = this;
        if (!a) {
            a = !0;
            var i = new Date(), s = ("0" + i.getHours()).slice(-2) + ":" + ("0" + i.getMinutes()).slice(-2) + ":" + ("0" + i.getSeconds()).slice(-2);
            e = setInterval(function() {
                if ("23:59:59" == s) t.updatePalyRecord(), t.setData({
                    times: 0
                }); else {
                    var e = t.data.times + 1;
                    t.setData({
                        times: e
                    });
                }
            }, 1e3);
        }
    },
    pauseIntval: function() {
        a && (a = !1, clearInterval(e));
    }
});



