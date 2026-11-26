var t = require("../../../@babel/runtime/helpers/defineProperty");

const app = getApp()
Page({
    data: {
        hwlist: null,
        allhwlist: null,
        hwcount: 0,
        page: 1,
        nomore: !1,
        showSelector: !1,
        selectorIndex: 1,
        taskVideoUrl: null,
        lastDay: null,
        commentAudioicon: "/static/dialogaudio-left.png",
        isplayConmentAudio: !1,
        headerbtns: [ {
            icon: "/static/hwlist-yq.png",
            text: "邀请好友",
            url: "/pages/exqrcode/exqrcode",
            type: 1
        }, {
            icon: "/static/hwlist-report.png",
            text: "学习报告",
            url: "/package/pages/prereviewend/prereviewend",
            type: 2
        }, {
            icon: "https://www.compass-kids.com/huiben/material/vapp/book.png",
            text: "Compass Kids绘本",
            url: "",
            type: 3
        }, {
            icon: "/static/hwlist-rank.png",
            text: "排行榜",
            url: "/pages/integralrank/integralrank",
            type: 4
        } ]
    },
    onLoad: function(t) {
        var e = this, s = t.classlevel, a = t.lessonno, i = t.lessonid, n = t.starttime, o = t.pflg, l = t.userid;
        if (console.log(l), l && "undefined" != l) var r = {
            token: l
        }; else if (0 == (r = app.globalData.token || []).length) return void wx.navigateTo({
            
        });
        console.log(r);
        var d = new Date();
        d.setTime(1e3 * parseInt(n) + 3456e5);
        var c = ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
        app.request({
            url: "https://www.compass-kids.com/Vapp/Lesson/getEndLesson",
            data: {
                lessonid: i,
                token:app.globalData.token
            },
            success: function(t) {
                if (200 == t.statusCode) {
                    var l = t.data.datalist[0], d = l.classtype;
                    e.setData({
                        classlevel: s,
                        lessonno: a,
                        classtype: d,
                        lessonid: i,
                        token: r.userid,
                        starttime: n,
                        lessoninfo: l,
                        pflg: o,
                        lastDay: c
                    }), wx.setStorageSync("lessoninfo", l);
                    var u = r.userid, h = e.data.page, w = e.data.selectorIndex;
                    app.request({
                        url: "https://www.compass-kids.com/Vapp/Prereview/getHomeworkList",
                        data: {
                            classlevel: s,
                            lessonno: a,
                            classtype: d,
                            starttime: n,
                            lessonid: i,
                            page: h,
                            token: u,
                            type: w
                        },
                        success: function(t) {
                            if (200 == t.statusCode) {
                                var s = t.data.hwlist, a = t.data.hwcount, i = t.data.pflg;
                                e.setData({
                                    hwlist: s,
                                    hwcount: a,
                                    pflg: i
                                });
                            } else wx.showToast({
                                title: "暂无作品",
                                icon: "none",
                                duration: 2e3,
                                success: function() {}
                            });
                        }
                    });
                }
            }
        });
    },
    onReady: function() {},
    onShow: function() {
        this.innerAudioContext = wx.createInnerAudioContext();
    },
    onHide: function() {
        this.innerAudioContext && this.innerAudioContext.stop();
    },
    onUnload: function() {
        this.innerAudioContext && this.innerAudioContext.destroy();
    },
    onPullDownRefresh: function(t) {},
    onReachBottom: function() {
        var t = this;
        if (!this.data.nomore) {
            wx.showLoading({
                title: "加载中……",
                mask: !0
            });
            var e = this.data.page;
            e += 1;
            var s = this.data.classlevel, a = this.data.lessonno, i = this.data.classtype, n = this.data.starttime, o = this.data.userid, l = this.data.hwlist, r = this.data.allhwlist, d = this.data.selectorIndex;
            app.request({
                url: "https://www.compass-kids.com/Vapp/Prereview/getHomeworkList",
                data: {
                    classlevel: s,
                    lessonno: a,
                    classtype: i,
                    starttime: n,
                    page: e,
                    token: o,
                    type: d
                },
                success: function(s) {
                    if (200 == s.statusCode) {
                        var a = s.data.hwlist, i = s.data.hwcount, n = s.data.pflg;
                        1 == d ? (l.push.apply(l, a), t.setData({
                            hwlist: l,
                            hwcount: i,
                            page: e,
                            pflg: n
                        })) : (r.push.apply(r, a), t.setData({
                            allhwlist: r,
                            hwcount: i,
                            page: e,
                            pflg: n
                        }));
                    } else t.setData({
                        nomore: !0
                    });
                },
                complete: function() {
                    wx.hideLoading();
                }
            });
        }
    },
    playCommentAudio: function(t) {
        var e = t.currentTarget.dataset.audiourl, s = t.currentTarget.dataset.index, a = t.currentTarget.dataset.id;
        this.setData({
            nowcindex: s,
            nowid: a
        }), this.audioAction(e);
    },
    audioAction: function(t) {
        var e = this;
        this.data.isplayConmentAudio ? this.innerAudioContext.stop() : (this.innerAudioContext.src = t, 
        this.innerAudioContext.play()), this.innerAudioContext.onPlay(function() {
            e.setData({
                commentAudioicon: "/static/dialogaudio-left.gif",
                isplayConmentAudio: !0
            });
        }), this.innerAudioContext.onEnded(function() {
            e.setData({
                commentAudioicon: "/static/dialogaudio-left.png",
                isplayConmentAudio: !1
            });
        }), this.innerAudioContext.onStop(function() {
            e.setData({
                commentAudioicon: "/static/dialogaudio-left.png",
                isplayConmentAudio: !1
            });
        });
    },
    likeAction: function(e) {
        var s = this;
        if (0 == (app.globalData.token || []).length) return wx.showToast({
            icon: "none",
            title: "登录过期了，请先登录哦"
        }), void setTimeout(function() {
            wx.navigateTo({
                
            });
        }, 1500);
        wx.showLoading({
            title: "加载中……",
            mask: !0
        });
        var a = e.currentTarget.dataset.hwid, i = e.currentTarget.dataset.index, n = this.data.selectorIndex;
        if (1 == n) var o = parseInt(this.data.hwlist[i].count_likes), l = this.data.hwlist[i].likes; else o = parseInt(this.data.allhwlist[i].count_likes), 
        l = this.data.allhwlist[i].likes;
        var r = app.globalData.token;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Prereview/likeAction",
            data: {
                hwid: a,
                token: r
            },
            success: function(e) {
                if (wx.hideLoading(), 200 == e.statusCode) {
                    var a, r, d = app.globalData.token;
                    if (1 == e.data.data) {
                        o += 1;
                        var c = {
                            id: d.userid,
                            photo: d.photo,
                            nickname: d.userenname
                        };
                        l.unshift(c);
                    } else {
                        o -= 1;
                        for (var u = 0; u < l.length; u++) l[u].id == d.userid && l.splice(u, 1);
                    }
                    if (1 == n) s.setData((t(a = {}, "hwlist[" + i + "].likeflg", e.data.data), t(a, "hwlist[" + i + "].count_likes", o), 
                    t(a, "hwlist[" + i + "].likes", l), a)); else s.setData((t(r = {}, "allhwlist[" + i + "].likeflg", e.data.data), 
                    t(r, "allhwlist[" + i + "].count_likes", o), t(r, "allhwlist[" + i + "].likes", l), 
                    r));
                } else wx.showToast({
                    title: "操作失败，请重试"
                });
            },
            fail: function() {
                wx.hideLoading();
            }
        });
    },
    gotoHwDetail: function(t) {},
    selectorChange: function(t) {
        var e = this;
        wx.showLoading({
            title: "加载中……",
            mask: !0
        });
        var s = t.currentTarget.dataset.index;
        if (1 == s) var a = "班级组"; else if (2 == s) a = "全部";
        this.setData({
            selectorText: a,
            showSelector: !1
        });
        var i = this.data.classlevel, n = this.data.lessonno, o = this.data.classtype, l = this.data.starttime, r = this.data.lessonid, d = this.data.userid;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Prereview/getHomeworkList",
            data: {
                classlevel: i,
                lessonno: n,
                classtype: o,
                starttime: l,
                lessonid: r,
                page: 1,
                token: d,
                type: s
            },
            success: function(t) {
                if (wx.hideLoading(), 200 == t.statusCode) {
                    var a = t.data.hwlist, i = t.data.hwcount, n = t.data.pflg;
                    1 == s ? e.setData({
                        hwlist: a,
                        hwcount: i,
                        page: 1,
                        pflg: n,
                        selectorIndex: s,
                        nomore: !1
                    }) : e.setData({
                        allhwlist: a,
                        hwcount: i,
                        page: 1,
                        pflg: n,
                        selectorIndex: s,
                        nomore: !1
                    });
                } else 1 == s ? e.setData({
                    hwlist: null,
                    hwcount: 0,
                    page: 1,
                    pflg: n,
                    selectorIndex: s,
                    nomore: !1
                }) : e.setData({
                    allhwlist: null,
                    hwcount: 0,
                    page: 1,
                    pflg: n,
                    selectorIndex: s,
                    nomore: !1
                }), wx.showToast({
                    title: "暂无作品",
                    icon: "none",
                    duration: 2e3,
                    success: function() {}
                });
            },
            fail: function() {
                wx.hideLoading();
            }
        });
    },
    gotoOpus: function(t) {
        var e = t.currentTarget.dataset.opusid, s = app.globalData.token;
        wx.navigateTo({
            url: "/package/pages/showopus/showopus?opusid=" + e + "&sessionid=" + s
        });
    },
    gotoTaskDetail: function(t) {
        var e = this, s = t.currentTarget.dataset.hwurl;
        this.setData({
            taskVideoUrl: s,
            taskVideoShow: !0
        }, function() {
            e.taskVideo = wx.createVideoContext("taskVideo", e), e.taskVideo.play(), e.taskVideo.requestFullScreen({
                direction: 0
            });
        });
    },
    taskVideoEnd: function() {
        this.setData({
            taskVideoShow: !1
        });
    },
    taskVideoFullscreenChange: function(t) {
        t.detail.fullScreen || (this.taskVideo.stop(), this.setData({
            taskVideoShow: !1
        }));
    },
    showSelector: function() {
        this.data.showSelector ? this.setData({
            showSelector: !1
        }) : this.setData({
            showSelector: !0
        });
    },
    clickIcon: function(t) {
        var e = this.data.pflg, s = t.currentTarget.dataset.type, a = t.currentTarget.dataset.url;
        if (2 == s) {
            if (1 != e) return void wx.showToast({
                title: "复习未完成哦",
                icon: "none"
            });
            var i = app.globalData.token;
            a = a + "?classtype=" + this.data.lessoninfo.classtype + "&classlevel=" + this.data.lessoninfo.classlevel + "&lessonno=" + this.data.lessoninfo.lessonno + "&lessontype=2&starttime=" + this.data.lessoninfo.starttime + "&lessonid=" + this.data.lessoninfo.lessonid + "&pflg=" + (e = this.data.pflg) + "&sessionid=" + i;
        } else {
            if (3 == s) return void wx.navigateToMiniProgram({
                appId: "wx4f54040a682ffda4",
                path: "/pages/index/index"
            });
            4 == s && (a = a + "?lessonid=" + this.data.lessoninfo.lessonid);
        }
        wx.navigateTo({
            url: a
        });
    },
    gotoLearnReport: function(t) {
        var e = t.currentTarget.dataset.index, s = this.data.selectorIndex;
        if (1 == s) var a = this.data.hwlist[e].sessionid, i = this.data.hwlist[e].pflg; else if (2 == s) a = this.data.allhwlist[e].sessionid, 
        i = this.data.allhwlist[e].pflg;
        if (1 == i) {
            var n = "/package/pages/prereviewend/prereviewend?classtype=" + this.data.lessoninfo.classtype + "&classlevel=" + this.data.lessoninfo.classlevel + "&lessonno=" + this.data.lessoninfo.lessonno + "&lessontype=2&starttime=" + this.data.lessoninfo.starttime + "&lessonid=" + this.data.lessoninfo.lessonid + "&pflg=" + (i = this.data.pflg) + "&sessionid=" + a;
            wx.navigateTo({
                url: n
            });
        } else wx.showToast({
            title: "复习未完成哦",
            icon: "none"
        });
    },
    gotoTaskImg: function(t) {
        var e = t.currentTarget.dataset.hwurl, s = t.currentTarget.dataset.index;
        console.log(s), wx.previewImage({
            current: e[s],
            urls: e
        });
    },
    commentImgPreview: function(t) {
        var e = t.currentTarget.dataset.url;
        wx.previewImage({
            urls: [ e ]
        });
    }
});