var t, e = require("../../@babel/runtime/helpers/defineProperty"), a = !1, i = !1;

const app = getApp()
Page({
    data: {
        eIndex: 0,
        showPart: !0,
        showExplainPart: !0,
        showTargetPart: !0,
        levelIndex: 0,
        atypeIndex: 999,
        type: 1,
        times: 0,
        showtips: !1,
        levelstep: 10,
        loading: !0,
        duration: 0,
        currentTime: 0
    },
    onLoad: function(t) {
        var e = this, a = t.type;
        if (this.setData({
            type: a
        }), 1 == a) var i = "每日看"; else i = "每日读";
        wx.setNavigationBarTitle({
            title: i
        });
        var s = app.globalData.token || null;
        s ? (this.setData({
            token: s.userid
        }), this.myvideo = wx.createVideoContext("myvideo"), app.request({
            url: "https://api.example.com/Vapp/Index/getDailyVideoList",
            data: {
                token: s.userid,
                type: this.data.type
            },
            success: function(t) {
                if (200 == t.statusCode) {
                    var a = t.data.elist, i = t.data.progress, s = t.data.eIndex, n = t.data.times, o = t.data.levelstep;
                    if (a.length < 1) return wx.showToast({
                        title: "无每日视频列表",
                        icon: "none"
                    }), void wx.navigateBack();
                    var d = [];
                    d = a;
                    var r = s - 10 > 0 ? s - 10 : 0, l = s + 10 < a.length ? s + 10 : a.length, c = d.slice(r, l);
                    e.setData({
                        elist: a,
                        showelist: c,
                        eIndex: s,
                        times: parseInt(n),
                        levelstep: parseInt(o),
                        loading: !1
                    }, function() {
                        i > 0 && (e.myvideo.seek(parseInt(i)), e.myvideo.play());
                    });
                }
            }
        })) : wx.navigateTo({
            
        });
    },
    onReady: function() {},
    onShow: function() {
        var t = this;
        app.request({
            url: "https://api.example.com/Vapp/Index/getDailyVideoTime",
            data: {
                token: this.data.userid,
                type: this.data.type
            },
            success: function(e) {
                var a = e.data.times;
                t.setData({
                    times: parseInt(a)
                });
            }
        });
    },
    onHide: function() {
        this.pauseIntval();
    },
    onUnload: function() {
        this.pauseIntval(), this.updateLastTime();
    },
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {
        return 1 == this.data.type ? {
            title: "每日看本周视频集"
        } : {
            title: "每日读视频集"
        };
    },
    eSelectorChange: function(t) {
        var e = this.data.eIndex, a = t.currentTarget.dataset.index;
        a != e && (this.myvideo.stop(), this.setData({
            eIndex: a
        }));
    },
    unlockAll: function() {
        var t = this, e = parseInt(this.data.myinte), a = parseInt(this.data.sumprice);
        e < a ? wx.showToast({
            title: "积分不足",
            icon: "none"
        }) : wx.showModal({
            title: "积分消费通知",
            content: "将花费" + a + "积分解锁本系列全部视频\n是否继续?",
            success: function(i) {
                if (i.confirm) {
                    var s = t.data.pid, n = t.data.userid;
                    app.request({
                        url: "https://api.example.com/Vapp/Integral/unlockAll",
                        data: {
                            pid: s,
                            token: n
                        },
                        success: function(i) {
                            if (200 == i.statusCode) {
                                for (var s = t.data.elist, n = 0; n < s.length; n++) s[n].lock = 1;
                                e -= a;
                                var o = app.globalData.token;
                                o.integral = e, wx.setStorageSync("session", o), t.setData({
                                    elist: s,
                                    myinte: e,
                                    sumprice: 0
                                });
                            }
                        }
                    });
                } else if (i.cancel) return void console.log("用户点击取消");
            }
        });
    },
    unlockThis: function() {
        var t = this, a = this.data.eIndex, i = this.data.elist[a].id, s = parseInt(this.data.elist[a].price), n = this.data.userid, o = parseInt(this.data.myinte);
        o < s ? wx.showToast({
            title: "积分不足",
            icon: "none"
        }) : wx.showModal({
            title: "积分消费通知",
            content: "将花费" + s + "积分解锁本集\n是否继续?",
            success: function(d) {
                if (d.confirm) app.request({
                    url: "https://api.example.com/Vapp/Integral/unlockOne",
                    data: {
                        eid: i,
                        token: n
                    },
                    success: function(i) {
                        if (200 == i.statusCode) {
                            var n, d = parseInt(t.data.sumprice);
                            o -= s, d -= s;
                            var r = app.globalData.token;
                            r.integral = o, wx.setStorageSync("session", r), t.setData((e(n = {}, "elist[" + a + "].lock", 1), 
                            e(n, "myinte", o), e(n, "sumprice", d), n));
                        }
                    }
                }); else if (d.cancel) return void console.log("用户点击取消");
            }
        });
    },
    playEnd: function() {
        var t = this;
        if (!i) {
            i = !0, setTimeout(function() {
                i = !1;
            }, 5e3);
            var a = this.data.eIndex, s = this.data.elist, n = s[a].id, o = s[a].sortid, d = parseInt(a) + 1;
            if (s.length > d) {
                var r;
                this.updateDailyVideono(n, o);
                for (var l = this.data.showelist, c = 0; c < l.length; c++) if (l[c].videono == d + 1) {
                    this.setData(e({}, "showelist.[" + c + "].lock", 0));
                    break;
                }
                this.setData((e(r = {}, "elist.[" + d + "].lock", 0), e(r, "eIndex", d), r), function() {
                    t.startIntval(), t.myvideo.play();
                });
            } else this.myvideo.exitFullScreen();
        }
    },
    updateDailyVideono: function(t, e) {
        var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "", i = this.data.userid, s = this.data.type;
        app.request({
            url: "https://api.example.com/Vapp/Index/updateDailyVideoRercord",
            data: {
                token: i,
                type: s,
                vid: t,
                vsortid: e
            },
            success: function(t) {
                200 == t.statusCode && a && a(t);
            }
        });
    },
    showPart: function(t) {
        var e = this.data.showPart;
        this.setData({
            showPart: !e
        });
    },
    getNextSeriesId: function(t) {
        var e = this.data.pid;
        app.request({
            url: "https://api.example.com/Vapp/VideoLibrary/getNextSeriesId",
            data: {
                pid: e
            },
            success: function(e) {
                t(e);
            }
        });
    },
    videoTimeUpdate: function(t) {
        var e = parseInt(t.detail.duration) ? parseInt(t.detail.duration) : 0, a = parseInt(t.detail.currentTime);
        this.setData({
            duration: e,
            currentTime: a
        }), e == a && (console.log("11111111"), this.playEnd());
    },
    startIntval: function() {
        var e = this;
        if (!a) {
            a = !0;
            var i = new Date(), s = ("0" + i.getHours()).slice(-2) + ":" + ("0" + i.getMinutes()).slice(-2) + ":" + ("0" + i.getSeconds()).slice(-2);
            t = setInterval(function() {
                if ("23:59:59" == s) e.updateDailyVideotimes(), e.setData({
                    times: 0
                }); else {
                    var t = e.data.times + 1;
                    e.setData({
                        times: t
                    });
                }
            }, 1e3);
        }
    },
    pauseIntval: function() {
        a && (a = !1, clearInterval(t), this.updateDailyVideotimes());
    },
    updateDailyVideotimes: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "", e = this.data.userid, a = this.data.type, i = this.data.times;
        app.request({
            url: "https://api.example.com/Vapp/Index/updateDailyVideotimes",
            data: {
                token: e,
                type: a,
                times: i
            },
            success: function(e) {
                200 == e.statusCode && t && t(e);
            }
        });
    },
    showtips: function() {
        this.setData({
            showtips: !this.data.showtips
        });
    },
    prebtnAction: function() {
        var t = this.data.levelstep, a = this.data.eIndex;
        if (a <= 0) wx.showToast({
            title: "没有更多了……",
            icon: "none"
        }); else {
            a = (a = 21 * Math.floor((a - 1) / t)) <= 0 ? 0 : a;
            for (var i = this.data.showelist, s = 0; s < i.length; s++) if (i[s].videono == a + 1) {
                this.setData(e({}, "showelist.[" + s + "].lock", 0));
                break;
            }
            this.setData(e({}, "elist[" + a + "].lock", 0)), a <= i[0].videono && this.loadleft(), 
            this.setData({
                eIndex: a
            });
        }
    },
    nextbtnAction: function() {
        var t = this.data.levelstep, a = this.data.eIndex, i = this.data.elist;
        if (a >= i.length - 1) wx.showToast({
            title: "没有更多了……",
            icon: "none"
        }); else {
            a = (a = 21 * Math.ceil((a + 1) / t)) >= i.length - 1 ? i.length - 1 : a;
            for (var s = this.data.showelist, n = 0; n < s.length; n++) if (s[n].videono == a + 1) {
                this.setData(e({}, "showelist.[" + n + "].lock", 0));
                break;
            }
            this.setData(e({}, "elist[" + a + "].lock", 0)), a >= s[s.length - 1].videono && this.loadright(), 
            this.setData({
                eIndex: a
            });
        }
    },
    loadleft: function() {
        var t = this.data.elist, e = this.data.showelist, a = e[0].videono - 1, i = a - 25 > 0 ? a - 25 : 0;
        e = t.slice(i, a).concat(e), this.setData({
            showelist: e
        });
    },
    loadright: function() {
        var t = this.data.elist, e = this.data.showelist, a = e[e.length - 1].videono, i = a + 25 < t.length ? a + 25 : t.length, s = t.slice(a, i);
        e = e.concat(s), this.setData({
            showelist: e
        });
    },
    updateLastTime: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "", e = this.data.eIndex, a = this.data.elist, i = a[e].id, s = this.data.duration, n = this.data.currentTime, o = this.data.userid, d = this.data.type;
        app.request({
            url: "https://api.example.com/Vapp/Index/updateLastTime",
            data: {
                vid: i,
                token: o,
                duration: s,
                currentTime: n,
                type: d
            },
            success: function(e) {
                t && t(e);
            }
        });
    },
    getVideoLastTime: function(t, e) {
        var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        app.request({
            url: "https://api.example.com/Vapp/Index/getVideoLastTime",
            data: {
                token: t,
                type: e
            },
            success: function(t) {
                a && a(t);
            }
        });
    }
});

