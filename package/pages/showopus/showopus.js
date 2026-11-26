var t = require("../../../@babel/runtime/helpers/defineProperty"), a = getApp();

const app = getApp()
Page({
    data: {
        autoplay: !0,
        userAudioplay: !0,
        audioStartText: "▶",
        audioEndText: "| |",
        audioText: "▶",
        audioStartImage: "https://www.compass-kids.com/huiben/material/opus-kaishi.png",
        audioEndImage: "https://www.compass-kids.com/huiben/material/opus-zanting.png",
        audioImage: "https://www.compass-kids.com/huiben/material/opus-zanting.png",
        isShowController: !0,
        replay: !1,
        playEnd: !1,
        flowerImage: "https://www.compass-kids.com/huiben/material/my-huatianchong.png?v=1.0",
        jumpRankingImg: "https://www.compass-kids.com/huiben/material/opus-jumpRanking.jpg?v=1.0",
        huangguanImg1: "https://www.compass-kids.com/huiben/material/opus-huangguan-1.png",
        huangguanImg2: "https://www.compass-kids.com/huiben/material/opus-huangguan-2.png",
        huangguanImg3: "https://www.compass-kids.com/huiben/material/opus-huangguan-3.png",
        sofaImage: "https://www.compass-kids.com/huiben/material/opus-shafa.png?v=2.0",
        commentImage: "https://www.compass-kids.com/huiben/material/my-pinglun.png?v=2.0",
        shareImage: "https://www.compass-kids.com/huiben/material/opus-fenxiang.png",
        glodImage: "https://www.compass-kids.com/huiben/material/index-jinbi.png?v=1",
        recordImage: "/static/xuexi.png",
        commentEmptyImage: "https://www.compass-kids.com/huiben/material/showopus-empty-comment.jpg?v=3.0",
        giveFlowerAction: !1,
        giveFlowerSuccess: !1,
        cur_gift_id: 0,
        cur_gift_image_back: "https://www.compass-kids.com/huiben/material/opus-flower-back.png?v=2.0",
        isCommentShow: !1,
        empty_flower_list: [ {
            id: 1,
            photo: "https://www.compass-kids.com/huiben/material/opus-shafa.png?v=2.0",
            text: "虚位以待",
            crown: "https://www.compass-kids.com/huiben/material/opus-huangguan-1.png"
        }, {
            id: 2,
            photo: "https://www.compass-kids.com/huiben/material/opus-shafa.png?v=2.0",
            text: "虚位以待",
            crown: "https://www.compass-kids.com/huiben/material/opus-huangguan-2.png"
        }, {
            id: 3,
            photo: "https://www.compass-kids.com/huiben/material/opus-shafa.png?v=2.0",
            text: "虚位以待",
            crown: "https://www.compass-kids.com/huiben/material/opus-huangguan-3.png"
        }, {
            id: 4,
            photo: "https://www.compass-kids.com/huiben/material/opus-shafa.png?v=2.0",
            text: "虚位以待",
            crown: ""
        }, {
            id: 5,
            photo: "https://www.compass-kids.com/huiben/material/opus-shafa.png?v=2.0",
            text: "虚位以待",
            crown: ""
        } ],
        giftList: [ {
            id: 1,
            image: "https://www.compass-kids.com/huiben/material/opus-flower.png?v=6.0",
            value: "1",
            active: !0,
            text: "每人，每日，每个作品可免费送一朵红花"
        }, {
            id: 3,
            image: "https://www.compass-kids.com/huiben/material/flowers-9-1.png?v=4.0",
            value: "9",
            active: !1,
            text: "需要消耗90金币"
        }, {
            id: 4,
            image: "https://www.compass-kids.com/huiben/material/flowers-39.png?v=2.0",
            value: "39",
            active: !1,
            text: "需要消耗390金币"
        }, {
            id: 3,
            image: "https://www.compass-kids.com/huiben/material/flowers-99.png?v=4.0",
            value: "99",
            active: !1,
            text: "需要消耗990金币"
        } ],
        delBtnWidth: 180,
        showToTop: !1,
        toTopImage: "https://www.compass-kids.com/huiben/material/index-fanhuidingbu.png",
        toIndexImage: "/static/share.png",
        viewImage: "https://www.compass-kids.com/huiben/material/opus-liulan.png",
        noPower: !1,
        beVip: !1,
        beStu: !1,
        isshareIframeShow: !1,
        shareopus: !0,
        btnstopsrc: "/static/dialogaudio-left.png",
        btnplaybacksrc: "/static/dialogaudio-right.png",
        isAutoplay: !0,
        isPlayOriginal: !1,
        isPlayBack: !1,
        talkbook_index: 0,
        showPage: !1
    },
    onLoad: function(t) {
        var e = t.opusid, o = new Date(), i = o.getFullYear() + "-" + ("0" + (o.getMonth() + 1)).slice(-2) + "-" + ("0" + o.getDate()).slice(-2), n = a.globalData.isIphonex;
        this.setData({
            opusid: e,
            today: i,
            isIphonex: n
        }), app.request({
            url: "https://www.compass-kids.com/Vapp/Book/addOpusBrowsingAction",
            data: {
                id: e
            },
            header: {
                "Content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(t) {}
        });
    },
    onReady: function() {},
    onShow: function() {
        var a = app.globalData.token || [];
        if (0 != a.length) var e = a.userid;
        e && this.setData({
            cur_userid: e
        }), this.innerAudioContext_showOpus = wx.createInnerAudioContext(), this.innerAudioContext_showOpus.autoplay = !0, 
        this.innerAudioContext_showOpus.obeyMuteSwitch = !1;
        var o = this, i = this.data.opusid, n = this.data.empty_flower_list;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Book/getOpusSource?v=1.0",
            data: {
                opusid: i
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(a) {
                if (200 == a.statusCode) {
                    for (var i, s = a.data.book_info, u = a.data.book_source, r = a.data.comment_list, d = a.data.flower_list, c = a.data.user_img, l = 0; l < n.length; l++) void 0 !== d[l] && (n[l].id = d[l].userid, 
                    n[l].photo = d[l].photo, n[l].count = d[l].count);
                    var h = a.data.opus_info, p = a.data.user_info;
                    if (4 == s.type) {
                        for (l = 0; l < u.length; l++) u[l].btnstopsrc = o.data.btnstopsrc, u[l].btnplaybacksrc = o.data.btnplaybacksrc;
                        p.userid != e ? wx.setNavigationBarTitle({
                            title: p.nickname + "的对话"
                        }) : wx.setNavigationBarTitle({
                            title: "我的对话"
                        });
                    } else p.userid != e ? wx.setNavigationBarTitle({
                        title: p.nickname + "的配音"
                    }) : wx.setNavigationBarTitle({
                        title: "我的配音"
                    });
                    if (4 != s.type) {
                        var g = u[0].pageaudio;
                        o.audioAction(g), 1 == o.data.userAudioplay && o.endButtonAnimation();
                    } else {
                        g = u[0].pageaudio_original;
                        o.originalAudioAction(g);
                    }
                    var w = u[0].pagetext, m = w.length, x = o.current = 0;
                    o.slider_cur = o.current, console.log(o.slider_cur);
                    var f = u.length;
                    o.setData((i = {
                        book_info: s,
                        book_source: u,
                        comment_list: r,
                        empty_flower_list: n,
                        flower_list: d,
                        opus_info: h,
                        user_info: p,
                        current_text: w,
                        current_text_length: m,
                        source_length: f,
                        current: o.current
                    }, t(i, "current", x), t(i, "user_img", c), i), function() {
                        setTimeout(function() {
                            o.setData({
                                showPage: !0
                            });
                        }, 500);
                    });
                } else wx.showToast({
                    title: a.data.message,
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {
        var t = this.data.opusid, a = this.data.user_info, e = this.data.book_info, o = e.rname, i = e.rcover;
        return {
            title: 4 == e.type ? a.nickname + "正在用英语和外教对话《" + o + "》，快来听听吧" : "这是" + a.nickname + "的配音作品《" + o + "》，快来送花吧",
            path: "/package/pages/showopus/showopus?opusid=" + t,
            imageUrl: i
        };
    },
    onHide: function() {
        console.log("hide"), this.innerAudioContext_showOpus.destroy();
        this.current = 0;
        this.slider_cur = this.current;
    },
    onUnload: function() {
        console.log("Unload"), void 0 !== this.innerAudioContext_showOpus && this.innerAudioContext_showOpus.destroy(), 
        void 0 !== this.originalAudioContext && this.originalAudioContext.destroy(), void 0 !== this.playbackAudioContext && this.playbackAudioContext.destroy();
        this.current = 0;
        this.slider_cur = this.current;
    },
    audioAction: function(t) {
        var a = this, e = this.data.userAudioplay, o = this.data.source_length, i = this.data.playEnd;
        this.innerAudioContext_showOpus.stop(), this.innerAudioContext_showOpus.src = t, 
        this.innerAudioContext_showOpus.src == t && this.innerAudioContext_showOpus.play(), 
        this.innerAudioContext_showOpus.onPlay(function() {}), this.innerAudioContext_showOpus.onEnded(function() {
            var t = !!e, n = e ? a.data.audioEndImage : a.data.audioStartImage;
            o - 1 == a.current && (i = !0, a.setData({
                isShowController: !0,
                audioImage: n
            })), a.setData({
                audioplay: t,
                playEnd: i
            });
        }), this.innerAudioContext_showOpus.onTimeUpdate(function() {
            var t = a.data.book_source, e = 1 / (5 * a.innerAudioContext_showOpus.duration);
            a.slider_cur += e;
            var o = a.slider_cur / t.length * 100;
            a.setData({
                current_percent: o
            });
        });
    },
    touchAudioImg: function() {
        this.data.autoplay;
        var t = this.data.userAudioplay ? this.data.audioEndImage : this.data.audioStartImage;
        t == this.data.audioEndImage && this.endButtonAnimation(), this.setData({
            audioImage: t,
            isShowController: !0
        });
    },
    touchAudioImgHide: function() {
        this.setData({
            isShowController: !1
        });
    },
    startOrEnd: function() {
        var t = this.data.autoplay, a = (this.data.source_length, this.data.userAudioplay), e = this.data.playEnd, o = a ? this.data.audioStartImage : this.data.audioEndImage, i = this.data.book_source;
        if (o == this.data.audioEndImage && this.endButtonAnimation(), this.setData({
            audioImage: o,
            autoplay: !t,
            userAudioplay: !a
        }), a) this.innerAudioContext_showOpus.stop(); else if (e) this.setData({
            audioplay: !0,
            playEnd: !1
        }); else {
            var n = i[this.current].pageaudio;
            this.audioAction(n);
        }
        this.setData({
            isShowController: !0
        });
    },
    swiperChange: function(t) {
        var a = this.data.source_length, e = this.current = t.detail.current;
        this.slider_cur = this.current;
        var o = this.data.playEnd, i = (this.data.audioplay, this.data.userAudioplay, this.data.book_source, 
        this.data.isShowController);
        a - 1 != this.current || o || this.setData({
            userAudioplay: !1
        }), a > this.current && this.audioTextChange(), 1 == i && this.setData({
            isShowController: !1
        }), this.setData({
            audioplay: !1,
            current: e
        });
    },
    audioTextChange: function() {
        var t = this.data.book_source, a = t[this.current].pageaudio;
        this.audioAction(a);
        var e = t[this.current].pagetext, o = e.length;
        this.setData({
            current_text: e,
            current_text_length: o
        });
    },
    jumpOtherOpus: function(t) {
        var a = this.data.cur_userid;
        console.log(a);
        var e = t.currentTarget.dataset.userid;
        a != e ? wx.navigateTo({
            url: "../otherOpusList/otherOpusList?userid=" + e
        }) : wx.switchTab({
            url: "/pages/my/my"
        });
    },
    giveFlower: function() {
        this.setData({
            giveFlowerAction: !0
        });
    },
    closeGiveGift: function() {
        this.setData({
            giveFlowerAction: !1
        });
    },
    giftChange: function(t) {
        for (var a = t.currentTarget.dataset.id, e = this.data.giftList, o = 0; o < e.length; o++) e[o].active = a == o;
        this.setData({
            giftList: e,
            cur_gift_id: a
        });
    },
    sendOut: function() {
        var t = app.globalData.token || null;
        if (!t) {
            var a = wx.getStorageSync("visitorSendF"), e = this.data.today;
            if (a == e) return void wx.showToast({
                title: "游客一天只能送出一朵花",
                icon: "none"
            });
        }
        var o = this;
        this.data.cur_userid;
        if (t) i = t.sessionid; else var i = 0;
        var n = this.data.opusid, s = this.data.giftList, u = this.data.opus_info, r = this.data.empty_flower_list, d = s[0].image, c = s[0].value;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Interaction/giveFlower",
            data: {
                id: i,
                opusid: n,
                num: c
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(a) {
                if (200 == a.statusCode) {
                    for (var i = a.data.data, n = i.flower_list, s = 0; s < r.length; s++) void 0 !== n[s] && (r[s].id = n[s].userid, 
                    r[s].photo = n[s].photo, r[s].count = n[s].count);
                    t || wx.setStorageSync("visitorSendF", e), u.likes = i.opus_info.likes, o.setData({
                        empty_flower_list: r,
                        opus_info: u,
                        giveFlowerSuccess: !0,
                        cur_gift_id: 0,
                        cur_gift_image: d
                    });
                } else wx.showToast({
                    title: a.data.message,
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    closeIframe: function() {
        this.setData({
            giveFlowerSuccess: !1,
            isCommentShow: !1,
            isshareIframeShow: !1
        });
    },
    commentShow: function() {
        if (!(app.globalData.token || [])) return wx.showToast({
            title: "先登录才可以评论噢！"
        }), void wx.navigateTo({
            
        });
        this.setData({
            isCommentShow: !0
        });
    },
    commentSuccess: function(t) {
        var a = app.globalData.token || [], e = this, o = (this.data.cur_userid, 
        a.sessionid), i = this.data.opusid, n = t.detail.value;
        if ("" == n) return wx.showToast({
            title: "评论内容不能为空哦",
            icon: "none",
            duration: 2e3
        }), !1;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Interaction/commentAction",
            data: {
                id: o,
                opusid: i,
                content: n
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(t) {
                if (console.log(t.data), 200 == t.statusCode) {
                    var a = t.data.comment_list;
                    e.setData({
                        comment_list: a,
                        isCommentShow: !1
                    });
                } else wx.showToast({
                    title: t.data.message,
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    commentMoveStart: function(t) {
        1 == t.touches.length && this.setData({
            startX: t.touches[0].clientX
        });
    },
    commentMove: function(t) {
        if (1 == t.touches.length) {
            var a = t.touches[0].clientX, e = this.data.startX - a, o = this.data.delBtnWidth, i = "";
            0 == e || e < 0 ? i = "left:0rpx" : e > 0 && (i = "left:-" + e + "rpx", e >= o && (i = "left:-" + o + "rpx"));
            var n = t.currentTarget.dataset.index, s = this.data.comment_list;
            s[n].txtStyle = i, this.setData({
                comment_list: s
            });
        }
    },
    commentMoveEnd: function(t) {
        if (1 == t.changedTouches.length) {
            var a = t.changedTouches[0].clientX, e = this.data.startX - a, o = this.data.delBtnWidth, i = e > o / 2 ? "left:-" + o + "rpx" : "left:0rpx", n = t.currentTarget.dataset.index, s = this.data.comment_list;
            s[n].txtStyle = i, this.setData({
                comment_list: s
            });
        }
    },
    deleteComment: function(t) {
        var a = app.globalData.token || [], e = this, o = t.currentTarget.dataset.id, i = (this.data.cur_userid, 
        a.sessionid), n = this.data.opusid;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Interaction/deleteComment",
            data: {
                id: i,
                opusid: n,
                comment_id: o
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(t) {
                if (console.log(t.data), 200 == t.statusCode) {
                    var a = t.data.comment_list;
                    e.setData({
                        comment_list: a
                    }), wx.showToast({
                        title: t.data.message,
                        duration: 2e3
                    });
                } else wx.showToast({
                    title: t.data.message,
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    toTop: function() {
        wx.pageScrollTo({
            scrollTop: 0
        });
    },
    toShare: function() {},
    jumpFlowerList: function() {
        var t = this.data.opusid;
        wx.navigateTo({
            url: "../flowerList/flowerList?opusid=" + t
        });
    },
    endButtonAnimation: function() {
        this.animation = wx.createAnimation({
            duration: 3e3,
            timingFunction: "ease"
        }), this.animation.opacity(1).step(), this.setData({
            animationData: this.animation.export()
        });
    },
    bookUserPower: function(t) {
        var a = app.globalData.token || null;
        console.log(a), a ? wx.showToast({
            title: "已经是学员了噢!",
            icon: "none"
        }) : wx.navigateTo({
            url: "/pages/home/tyk"
        });
    },
    closeFrame: function() {
        this.setData({
            noPower: !1,
            beStu: !1,
            beVip: !1
        });
    },
    formatData: function(t) {
        for (var a = t.split("&"), e = {}, o = 0; o < a.length; o++) {
            var i = a[o].split("="), n = i.shift(), s = i.join("=");
            e[n] = s;
        }
        return e;
    },
    showShareIframe: function() {
        this.setData({
            isshareIframeShow: !0
        });
    },
    savePhoto: function() {
        var t = this.data.opusid, a = this.data.user_info, e = null != this.data.opus_info.score ? this.data.opus_info.score : "", o = "";
        "1" == a.in_21 && (o = a.days), wx.showLoading({
            title: "保存到相册中…"
        }), app.request({
            url: "https://www.compass-kids.com/Vapp/Savephoto/getRecordPhoto",
            data: {
                opusid: t,
                days: o,
                score: e
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(t) {
                if (200 == t.statusCode) {
                    var a = t.data.path, e = Date.parse(new Date());
                    a = a + "?v=" + e, wx.downloadFile({
                        url: a,
                        success: function(t) {
                            wx.saveImageToPhotosAlbum({
                                filePath: t.tempFilePath,
                                success: function(t) {
                                    wx.hideLoading(), setTimeout(function() {
                                        wx.previewImage({
                                            current: a,
                                            urls: [ a ]
                                        });
                                    }, 1500), wx.showToast({
                                        title: "已保存到手机相册，\n快分享到朋友圈吧。",
                                        icon: "none",
                                        duration: 1500
                                    });
                                }
                            });
                        }
                    });
                } else wx.showToast({
                    title: t.data.message,
                    icon: "success",
                    duration: 2e3
                });
            }
        });
    },
    audioController: function(t) {
        var a = this, e = t.currentTarget.dataset.url, o = t.currentTarget.dataset.index, i = this.data.isPlayBack, n = this.data.isPlayOriginal;
        i && this.playbackAudioContext.stop(), n && (console.log("停止正在播放的音频"), this.originalAudioContext.stop()), 
        setTimeout(function() {
            a.setData({
                talkbook_index: o,
                talkbook_url: e
            }), a.originalAudioAction(e);
        }, 200);
    },
    originalAudioAction: function(a) {
        var e = this;
        this.originalAudioContext || (this.originalAudioContext = wx.createInnerAudioContext(), 
        this.originalAudioContext.onPlay(function() {
            var a, o = e.data.talkbook_index;
            e.setData((t(a = {}, "book_source[" + o + "].btnstopsrc", "/static/dialogaudio-left.gif"), 
            t(a, "isPlayOriginal", !0), a));
        }), this.originalAudioContext.onPause(function() {
            var a, o = e.data.talkbook_index;
            e.setData((t(a = {}, "book_source[" + o + "].btnstopsrc", "/static/dialogaudio-left.png"), 
            t(a, "isPlayOriginal", !1), a));
        }), this.originalAudioContext.onEnded(function() {
            var a, o = e.data.talkbook_index;
            if (e.setData((t(a = {}, "book_source[" + o + "].btnstopsrc", "/static/dialogaudio-left.png"), 
            t(a, "isPlayOriginal", !1), a)), e.data.isAutoplay) {
                var i = e.data.book_source[o].pageaudio;
                e.playbackAudioAction(i);
            }
        }), this.originalAudioContext.onStop(function() {
            var a, o = e.data.talkbook_index;
            console.log(o), e.setData((t(a = {}, "book_source[" + o + "].btnstopsrc", "/static/dialogaudio-left.png"), 
            t(a, "isPlayOriginal", !1), a));
        })), this.originalAudioContext.src = a, this.originalAudioContext.play();
    },
    playbackController: function(t) {
        var a = this, e = t.currentTarget.dataset.url, o = t.currentTarget.dataset.index, i = this.data.isPlayBack, n = this.data.isPlayOriginal;
        i && this.playbackAudioContext.stop(), n && this.originalAudioContext.stop(), setTimeout(function() {
            a.setData({
                talkbook_index: o,
                talkbook_url: e
            }), a.playbackAudioAction(e);
        }, 200);
    },
    playbackAudioAction: function(a) {
        var e = this;
        this.playbackAudioContext || (this.playbackAudioContext = wx.createInnerAudioContext(), 
        this.playbackAudioContext.onPlay(function() {
            var a, o = e.data.talkbook_index;
            e.setData((t(a = {}, "book_source[" + o + "].btnplaybacksrc", "/static/dialogaudio-right.gif"), 
            t(a, "isPlayBack", !0), a));
        }), this.playbackAudioContext.onPause(function() {
            var a, o = e.data.talkbook_index;
            e.setData((t(a = {}, "book_source[" + o + "].btnplaybacksrc", "/static/dialogaudio-right.png"), 
            t(a, "isPlayBack", !1), a));
        }), this.playbackAudioContext.onEnded(function() {
            var a, o = e.data.talkbook_index;
            if (e.setData((t(a = {}, "book_source[" + o + "].btnplaybacksrc", "/static/dialogaudio-right.png"), 
            t(a, "isPlayBack", !1), a)), e.data.isAutoplay) {
                var i = e.data.book_source;
                if (i.length > o + 1) {
                    var n = i[o + 1].pageaudio_original, s = e.createRpx2px()(355 * (o + 1) * 2);
                    wx.pageScrollTo({
                        scrollTop: s,
                        duration: 500
                    }), e.setData({
                        talkbook_index: o + 1
                    }), e.originalAudioAction(n);
                }
            }
        }), this.playbackAudioContext.onStop(function() {
            var a, o = e.data.talkbook_index;
            console.log(o), e.setData((t(a = {}, "book_source[" + o + "].btnplaybacksrc", "/static/dialogaudio-right.png"), 
            t(a, "isPlayBack", !1), a));
        })), this.playbackAudioContext.src = a, this.playbackAudioContext.play();
    },
    createRpx2px: function() {
        var t = wx.getSystemInfoSync().windowWidth;
        return function(a) {
            return t / 750 * a;
        };
    }
});