var t = require("../../@babel/runtime/helpers/defineProperty");

const app = getApp()
Page({
    data: {
        list: [],
        page: 1,
        nomore: !1,
        showSelector: !1,
        selectorIndex: 1,
        taskVideoUrl: null,
        lastDay: null,
        commentAudioicon: "/static/dialogaudio-left.png",
        isplayConmentAudio: !1,
        weekIndex: 0,
        minTime: 0,
        mask: !1,
        editAnimation: null,
        editlistIndex: 0
    },
    onLoad: function(t) {
        var e = this, i = app.globalData.token || [];
        0 != i.length ? (this.setData({
            token: i.userid
        }), this.getList(1, 0, function(t) {
            if (200 == t.statusCode) {
                var i = t.data.list;
                e.setData({
                    list: i,
                    weeklist: t.data.weeklist,
                    showDate: t.data.showDate,
                    dayIndex: t.data.weekno,
                    today: t.data.today,
                    selectday: t.data.today,
                    minTime: t.data.minTime
                });
            }
        }), this.animationlist = wx.createAnimation({
            duration: 300,
            transformOrigin: "100% 0 0"
        })) : wx.navigateTo({
            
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
            var i = this.data.selectday;
            this.getList(e, i, function(e) {
                wx.hideLoading();
                var i = e.data.list;
                if (0 == i.length) t.setData({
                    nomore: !0
                }); else {
                    var a = t.data.list;
                    a.push.apply(a, i), t.setData({
                        list: a
                    });
                }
            });
        }
    },
    changeweekIndex: function(t) {
        var e = this, i = t.currentTarget.dataset.type, a = this.data.weekIndex;
        if (1 == i) {
            if (++a > 0) return;
        } else if (--a < -52) return void wx.showModal({
            title: "提示",
            content: "只能查看过去一年内的任务详情哦",
            confirmText: "我知道了",
            showCancel: !1,
            confirmColor: "#1edd14",
            success: function(t) {
                t.confirm && console.log("用户点击确定");
            }
        });
        this.setData({
            weekIndex: a
        }, function() {
            e.getList(1, 0, function(t) {
                e.setData({
                    weeklist: t.data.weeklist,
                    showDate: t.data.showDate
                });
            });
        });
    },
    dayIndexChange: function(t) {
        var e = this, i = t.currentTarget.dataset.index, a = this.data.weeklist, n = this.data.today, s = this.data.minTime;
        a[i].daytime > n || a[i].daytime < s || this.setData({
            selectday: a[i].daytime,
            dayIndex: i
        }, function() {
            var t = e.data.selectday;
            e.getList(1, t, function(t) {
                e.setData({
                    list: t.data.list,
                    nomore: !1,
                    page: 1
                });
            });
        });
    },
    playCommentAudio: function(t) {
        var e = t.currentTarget.dataset.audiourl, i = t.currentTarget.dataset.index, a = t.currentTarget.dataset.id;
        this.setData({
            nowcindex: i,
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
        var i = this;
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
        var a = e.currentTarget.dataset.hwid, n = e.currentTarget.dataset.index, s = this.data.selectorIndex;
        if (1 == s) var o = parseInt(this.data.hwlist[n].count_likes), d = this.data.hwlist[n].likes; else o = parseInt(this.data.allhwlist[n].count_likes), 
        d = this.data.allhwlist[n].likes;
        var l = app.globalData.token;
        app.request({
            url: "https://api.example.com/Vapp/Prereview/likeAction",
            data: {
                hwid: a,
                token: l
            },
            success: function(e) {
                if (wx.hideLoading(), 200 == e.statusCode) {
                    var a, l, r = app.globalData.token;
                    if (1 == e.data.data) {
                        o += 1;
                        var u = {
                            id: r.userid,
                            photo: r.photo,
                            nickname: r.userenname
                        };
                        d.unshift(u);
                    } else {
                        o -= 1;
                        for (var c = 0; c < d.length; c++) d[c].id == r.userid && d.splice(c, 1);
                    }
                    if (1 == s) i.setData((t(a = {}, "hwlist[" + n + "].likeflg", e.data.data), t(a, "hwlist[" + n + "].count_likes", o), 
                    t(a, "hwlist[" + n + "].likes", d), a)); else i.setData((t(l = {}, "allhwlist[" + n + "].likeflg", e.data.data), 
                    t(l, "allhwlist[" + n + "].count_likes", o), t(l, "allhwlist[" + n + "].likes", d), 
                    l));
                } else wx.showToast({
                    title: "操作失败，请重试"
                });
            },
            fail: function() {
                wx.hideLoading();
            }
        });
    },
    getList: function(t, e) {
        var i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "", a = this.data.weekIndex;
        app.request({
            url: "https://api.example.com/Vapp/Index/getSignRecord",
            data: {
                weekIndex: a,
                page: t,
                day: e
            },
            success: function(t) {
                i && i(t);
            }
        });
    },
    gotoTaskDetail: function(t) {
        var e = this, i = t.currentTarget.dataset.hwurl;
        this.setData({
            taskVideoUrl: i,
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
    gotoTaskImg: function(t) {
        var e = t.currentTarget.dataset.hwurl, i = t.currentTarget.dataset.index;
        console.log(i), wx.previewImage({
            current: e[i],
            urls: e
        });
    },
    commentImgPreview: function(t) {
        var e = t.currentTarget.dataset.url;
        wx.previewImage({
            urls: [ e ]
        });
    },
    editListIn: function(t) {
        var e = this;
        console.log("进入动画"), this.animationlist.opacity(1).scale(1).step(), this.setData({
            editlistIndex: t
        }, function() {
            e.setData({
                mask: !0,
                editAnimation: e.animationlist.export()
            });
        });
    },
    editListOut: function(t) {
        var e = this;
        console.log("退出动画"), this.animationlist.scale(.1).opacity(0).step(), this.setData({
            mask: !1,
            editAnimation: this.animationlist.export()
        }), setTimeout(function() {
            e.setData({
                editlistIndex: 0
            });
        }, 300);
    },
    toggleEditList: function(t) {
        var e = t.currentTarget.dataset.index;
        this.data.editlistIndex ? this.editListOut(e) : this.editListIn(e);
    },
    withdrawSign: function() {
        var t = this, e = this.data.editlistIndex, i = this.data.list[e - 1].id;
        app.request({
            url: "https://api.example.com/Vapp/Index/withdrawSign",
            data: {
                id: i
            },
            success: function(e) {
                if (200 == e.statusCode) {
                    var i = t.data.selectday;
                    t.getList(1, i, function(e) {
                        t.setData({
                            list: e.data.list,
                            page: 1
                        });
                    });
                } else wx.showToast({
                    title: e.data.msg,
                    icon: "none"
                });
            },
            complete: function() {
                t.editListOut();
            }
        });
    },
    deleteSign: function() {
        var t = this, e = this.data.editlistIndex, i = this.data.list[e - 1].id;
        app.request({
            url: "https://api.example.com/Vapp/Index/deleteSign",
            data: {
                id: i
            },
            success: function(e) {
                if (200 == e.statusCode) {
                    var i = t.data.selectday;
                    t.getList(1, i, function(e) {
                        t.setData({
                            list: e.data.list,
                            page: 1
                        });
                    });
                } else wx.showToast({
                    title: e.data.msg,
                    icon: "none"
                });
            },
            complete: function() {
                t.editListOut();
            }
        });
    }
});


