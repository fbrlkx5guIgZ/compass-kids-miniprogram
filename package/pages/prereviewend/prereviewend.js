var e = require("../../../@babel/runtime/helpers/defineProperty");

const app = getApp()
Page({
    data: {
        getLearnReportSourceAPI: "https://www.compass-kids.com/Vapp/Prereview/getLearnReportSource",
        addPrereviewLockAPI: "https://www.compass-kids.com/Vapp/Prereview/addPrereviewLock",
        end_star_0: "https://www.compass-kids.com/huiben/material/record-star-0.png?v=1.0",
        end_star_1: "https://www.compass-kids.com/huiben/material/record-star-1.png?v=1.0",
        end_star_2: "https://www.compass-kids.com/huiben/material/record-star-2.png?v=1.0",
        end_star_3: "https://www.compass-kids.com/huiben/material/record-star-3.png?v=1.0",
        showLearnxd: !1,
        learnxd: "",
        isshowBtn: !1,
        canvasInfo: null,
        inteNotice: !1,
        loading: !0
    },
    onLoad: function(t) {
        wx.removeStorageSync("lessonPartProgress");
        var a = null != t.iscode && t.iscode, s = t.sessionid, o = t.classtype, n = t.classlevel, i = t.lessonno, r = t.version, l = t.lessontype, d = t.starttime ? t.starttime : null;
        null == d && (d = wx.getStorageSync("lessoninfo").starttime || null);
        var c = t.lessonid ? t.lessonid : null, p = t.pflg ? t.pflg : null;
        if (null == o) {
            var u = decodeURIComponent(t.scene), h = this.formatData(u);
            o = h.a, n = h.b, i = h.c, l = h.d, s = h.u, r = h.x;
            a = !0;
        }
        if (1 == l) var w = "基础关", v = "词汇跟读"; else if (2 == l) w = "提升关", v = "绘本配音";
        if (app.globalData.token == s) var f = !0; else f = !1;
        var g = parseInt(d) + 345600, m = new Date(1e3 * g), x = m.getFullYear() + "-" + ("0" + (m.getMonth() + 1)).slice(-2) + "-" + ("0" + m.getDate()).slice(-2);
        this.setData(e({
            classtype: o,
            classlevel: n,
            lessonno: i,
            lessontype: l,
            lessontypeText: w,
            token:app.globalData.token,
            opustitle: v,
            version: r,
            iscode: a,
            starttime: d,
            pflg: p,
            lessonid: c,
            isshowBtn: f,
            today: x
        }, "version", r));
    },
    onReady: function() {},
    onShow: function() {
        wx.showLoading({
            title: "加载中……"
        });
        var e = this.data.classtype, t = this.data.classlevel, a = this.data.lessonno, s = this.data.lessontype, o = this.data.lessonid, n = (this.data.addPrereviewLockAPI, 
        this.data.version), i = this.data.sessionid, r = this.data.getLearnReportSourceAPI, l = this.data.starttime, d = this;
        app.request({
            url: r,
            data: {
                classtype: e,
                classlevel: t,
                lessonno: a,
                version: n,
                lessontype: s,
                id: i,
                starttime: l,
                lessonid: o
            },
            success: function(e) {
                if (wx.hideLoading(), console.log(e), 404 != e.statusCode) {
                    for (var t = e.data.part, a = e.data.book, s = e.data.opus, o = e.data.topus, n = e.data.total, i = e.data.totalpercent, r = e.data.taskid, l = s ? s.bookid : 0, c = e.data.userinfo, p = e.data.pflg, u = e.data.compnum, h = e.data.endtime, w = e.data.picpart, v = e.data.lessoninfo, f = 0; f < t.length; f++) t[f].score >= 60 && t[f].score < 70 || t[f].score >= 70 && t[f].score < 80 ? t[f].scorestyle = "yellow" : (t[f].score >= 80 && t[f].score, 
                    t[f].scorestyle = "green");
                    if (s && (s.score >= 0 && s.score < 70 ? s.scorestyle = "red" : s.score >= 70 && s.score < 80 ? s.scorestyle = "yellow" : (s.score >= 80 && s.score, 
                    s.scorestyle = "green")), n > 0 && n < 60) var g = "red", m = d.data.end_star_1; else if (n >= 60 && n < 80) g = "yellow", 
                    m = d.data.end_star_2; else g = "green", m = d.data.end_star_3;
                    // debugger
                    d.setData({
                        partList: t,
                        opus: s,
                        topus: o,
                        total: n,
                        totalstar: m,
                        totalpercent: i,
                        userinfo: c,
                        totalstyle: g,
                        taskid: r,
                        book: a,
                        lessoninfo: v,
                        bookid: l,
                        pflg: p,
                        endtime: h,
                        picpart: w,
                        compnum: u,
                        loading: !1
                    }), 403 == e.statusCode && (wx.showModal({
                        title: "错误提示",
                        content: "未找到绘本作品哦，\n请重新配音并发布绘本作品吧！",
                        showCancel: !1,
                        confirmText: "我知道了",
                        confirmColor: "#1edd14"
                    }), d.setData({
                        isshowBtn: !1
                    }));
                } else wx.showToast({
                    title: e.data.error,
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function(e) {
        return {
            title: "我的学习报告",
            path: "/package/pages/prereviewend/prereviewend?iscode=true&classtype=" + this.data.classtype + "&classlevel=" + this.data.classlevel + "&lessonno=" + this.data.lessonno + "&lessontype=" + this.data.lessontype + "&sessionid=" + this.data.sessionid
        };
    },
    gotoMyopus: function(e) {
        var t = e.currentTarget.dataset.opusid, a = this.data.sessionid;
        wx.navigateTo({
            url: "/package/pages/showopus/showopus?opusid=" + t + "&sessionid=" + a
        });
    },
    makeimage: function(e) {
        var t = this, a = app.globalData.token, s = this.data.lessontype, o = this.data.classtype, n = this.data.classlevel, i = this.data.lessonno, r = this.data.version, l = e.currentTarget.dataset.bookid;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Prereview/getVappSmallCode",
            data: {
                id: a,
                bookid: l,
                lessontype: s,
                classtype: o,
                classlevel: n,
                lessonno: i,
                version: r
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(e) {
                if (200 == e.statusCode) {
                    var a = e.data.data, s = t.data.userinfo, o = t.data.total, n = t.data.totalpercent, i = t.data.opus.rcover, r = t.data.opus.rname;
                    r = "《" + r + "》";
                    var l = {
                        avatarUrl: s.photo,
                        nickName: s.nickname,
                        total: o,
                        percent: n,
                        cover: i,
                        lessonname: r,
                        codeUrl: a
                    };
                    t.setData({
                        canvasInfo: l,
                        visible: !0
                    });
                } else wx.showToast({
                    title: "请重试……",
                    icon: "none"
                });
            }
        });
    },
    gotoHwall: function() {
        var e = this.data.pflg;
        this.data.starttime, this.data.lessonno, this.data.lessonid, this.data.classlevel;
        if (1 != e) {
            var t = this.data.compnum;
            if (t < 1) this.setData({
                showLearnxd: !0
            }); else {
                if (t >= 1 && t < 4) var a = 1; else a = 0;
                wx.showLoading({
                    title: "",
                    mask: !0
                }), this.getClockIn(a);
            }
        }
    },
    prereviewSign: function() {
        if (1 != this.data.pflg) {
            wx.showLoading({
                title: "",
                mask: !0
            });
            var e = this.data.starttime, t = new Date().getTime(), a = this.data.compnum;
            if (a < 1) {
                if (t < 1e3 * e) var s = 2; else s = 1;
                this.getClockIn(s);
            } else {
                if (a >= 1 && a < 4) s = 1; else s = 0;
                this.getClockIn(s);
            }
        }
    },
    formatData: function(e) {
        for (var t = e.split("&"), a = {}, s = 0; s < t.length; s++) {
            var o = t[s].split("="), n = o.shift(), i = o.join("=");
            a[n] = i;
        }
        return a;
    },
    addPrereviewLock: function(e, t, a, s, o, n) {
        var i = app.globalData.token;
        app.request({
            url: n,
            data: {
                token: i,
                lessonno: e,
                classtype: t,
                level: a,
                type: s,
                lock: o
            },
            success: function(e) {
                e.statusCode;
            }
        });
    },
    learnxdInput: function(e) {
        var t = e.detail.value;
        this.setData({
            learnxd: t
        });
    },
    learnxdCancal: function() {
        this.setData({
            showLearnxd: !1
        });
    },
    learnxdConfirm: function() {
        var e = this.data.endtime;
        if (new Date().getTime() > 1e3 * e) {
            var t = 1;
            this.getClockIn(t);
        } else {
            t = 2;
            this.getClockIn(t);
        }
    },
    close: function() {
        this.setData({
            visible: !1
        });
    },
    inteClose: function() {
        this.setData({
            inteNotice: !1
        });
    },
    checkpicpart: function(e) {
        var t = e.currentTarget.dataset.url;
        wx.previewImage({
            urls: [ t ]
        });
    },
    getClockIn: function(t) {
        var a = this, s = this.data.learnxd, o = (this.data.starttime, this.data.lessonno), n = this.data.classtype, i = this.data.lessonid, r = this.data.classlevel, l = this.data.lessontype, d = app.globalData.token, c = this.data.total, p = (this.data.compnum, 
        null);
        this.data.opus && (p = this.data.opus.id);
        var u = null;
        this.data.topus && (u = this.data.topus.id), app.request({
            url: "https://www.compass-kids.com/Vapp/Prereview/confirmHw",
            data: {
                lessonno: o,
                classtype: n,
                classlevel: r,
                lessontype: l,
                token: d,
                total: c,
                opusid: p,
                topusid: u,
                lidea: s,
                lessonid: i,
                isinte: t
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(s) {
                if (wx.hideLoading(), 200 == s.statusCode) {
                    if (t > 0) var o = !0; else o = !1;
                    a.setData(e({
                        pflg: 1,
                        showLearnxd: !1,
                        learnxd: "",
                        inteNotice: o,
                        inte: t
                    }, "showLearnxd", !1)), setTimeout(function() {
                        a.setData({
                            inteNotice: !1
                        });
                    }, 3e3);
                } else wx.showToast({
                    icon: "none",
                    title: s.data.error
                });
            },
            fail: function() {
                wx.hideLoading();
            }
        });
    }
});