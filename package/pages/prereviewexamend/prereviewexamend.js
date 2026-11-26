const app = getApp()
Page({
    data: {
        excellentUrl: "https://www.compass-kids.com/huiben/material/part-excellent.png",
        goodUrl: "https://www.compass-kids.com/huiben/material/part-good.png",
        passUrl: "https://www.compass-kids.com/huiben/material/part-pass.png",
        failUrl: "https://www.compass-kids.com/huiben/material/part-fail.png",
        trophy_success: "https://www.compass-kids.com/huiben/material/trophy_success.png?v=1",
        trophy_fail: "https://www.compass-kids.com/huiben/material/trophy_fail.png",
        good_audio: "/static/1_good.mp3",
        amazing_audio: "/static/2_amazing.mp3",
        great_audio: "/static/3_great.mp3",
        excellent_audio: "/static/4_excellent.mp3",
        unbelieveable_audio: "/static/5_unbelieveable.mp3",
        fail_audio: "/static/fail.mp3",
        next_part_id: 0
    },
    imageLoad: function(e) {
        var s = this.data.proportion, a = e.detail.width, t = e.detail.height;
        s < 1.608 && (a *= 1 - (1.608 - s), t *= 1 - (1.608 - s)), this.setData({
            pximgwidth: a,
            pximgheight: t
        });
    },
    onLoad: function(e) {
        wx.removeStorageSync("lessonPartProgress");
        var s = this, a = app.globalData.token, t = null != e.exam_id ? e.exam_id : "", i = null != e.part_id ? e.part_id : "", o = null != e.score ? e.score : 0, n = null != e.bookid ? e.bookid : "", r = parseInt(e.lock), l = e.lessontype, d = e.lessonno, p = e.classtype, c = e.classlevel, u = e.lessonid, h = e.version, v = null != e.curpart ? e.curpart : "", x = null != e.videourl ? e.videourl : "", w = null != e.index ? e.index : "", g = null != e.isfull ? e.isfull : "", y = null != e.iscanprogress ? e.iscanprogress : "", m = app.globalData.token;
        app.request({
            url: "https://www.compass-kids.com/Vapp/User/getUserInfoNew",
            data: {
                id: m
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            success: function(e) {
                var a = e.data.nickname, t = e.data.photo;
                s.setData({
                    nickname: a,
                    headphoto: t
                });
            }
        });
        var f = this.getTips(o), _ = f.tips, b = f.wordscolor, k = f.imgLabel, T = f.trophy_img, P = f.audio_src, S = wx.getStorageSync("partList"), C = S[r], I = S[r + 1];
        this.setData({
            token: a,
            score: o,
            part_id: i,
            exam_id: t,
            tips: _,
            wordscolor: b,
            imgLabel: k,
            trophy_img: T,
            audio_src: P,
            containerClass: "",
            lock: r,
            lessontype: l,
            lessonno: d,
            classlevel: c,
            classtype: p,
            bookid: n,
            lessonid: u,
            thisPartInfo: C,
            nextPartInfo: I,
            curpart: v,
            videourl: x,
            index: w,
            isfull: g,
            iscanprogress: y,
            version: h
        });
        var U = wx.createSelectorQuery();
        s = this;
        U.select(".container").boundingClientRect(function(e) {
            var a = e.height;
            wx.getSystemInfo({
                success: function(e) {
                    var t = e.windowHeight, i = e.windowWidth;
                    if (a < t) var o = "paved"; else o = "not-paved";
                    s.setData({
                        containerClass: o,
                        proportion: t / i
                    });
                }
            });
        }).exec(), wx.removeStorageSync("lessonPartProgress");
    },
    onReady: function() {
        this.data.bookid, this.data.nextPartInfo;
        var e = this;
        setTimeout(function() {
            e.innerAudioContext = wx.createInnerAudioContext();
            var s = e.data.audio_src;
            e.audioAction(e.innerAudioContext, s);
        }, 1e3);
    },
    onHide: function() {
        this.innerAudioContext.stop();
    },
    onUnload: function() {
        this.innerAudioContext.stop();
    },
    onShow: function() {},
    getTips: function(e) {
        if (0 == e || e >= 80) {
            var s = "闯关成功", a = "green";
            if (0 == e || e >= 95 && e <= 100) {
                var t = this.data.excellentUrl, i = this.data.trophy_success;
                if (100 == e) var o = this.data.unbelieveable_audio; else o = this.data.excellent_audio;
            } else if (e > 80 && e < 95) t = this.data.goodUrl, i = this.data.trophy_success, 
            o = this.data.great_audio; else if (e = 80) t = this.data.passUrl, i = this.data.trophy_success, 
            o = this.data.good_audio;
        } else if (e < 80) s = "闯关结束", a = "red", t = this.data.failUrl, i = this.data.trophy_fail, 
        o = this.data.fail_audio;
        var n = [];
        return n.tips = s, n.wordscolor = a, n.imgLabel = t, n.trophy_img = i, n.audio_src = o, 
        n;
    },
    nextPart: function() {
        var e = this, s = this.data.exam_id, a = this.data.part_id, t = this.data.userid;
        this.data.score;
        app.request({
            url: "https://www.compass-kids.com/Vapp/Challenge/getNextPrat",
            data: {
                exam_id: s,
                part_id: a,
                token: t
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(s) {
                if (200 == s.statusCode) var a = s.data.id, t = ""; else if ("201" == s.statusCode) a = "", 
                t = s.data.data;
                e.setData({
                    next_part_id: a,
                    next_book_id: t
                });
            }
        });
    },
    goToNextPart: function() {
        var e = this.data.thisPartInfo, s = this.data.nextPartInfo, a = this.data.score;
        if (2 == e.type) var t = e.partid; else t = "";
        var i = this.data.lock, o = this.data.lessontype, n = this.data.lessonno, r = this.data.classtype, l = this.data.classlevel, d = this.data.lessonid, p = this.data.version;
        if (console.log(a), 2 == s.type) if (0 == a || a >= 80 || 2 != e.type) {
            var c = s.partid, u = s.examid;
            wx.redirectTo({
                url: "/package/pages/prereviewexam/prereviewexam?exam_id=" + u + "&part_id=" + c + "&index=" + (i + 1) + "&lessontype=" + o + "&lessonno=" + n + "&classtype=" + r + "&classlevel=" + l + "&lessonid=" + d + "&version=" + p
            });
        } else {
            u = e.examid;
            wx.showModal({
                title: "温馨提示",
                content: "80分已上才算过关哦，再挑战一次吧！",
                confirmText: "好的",
                success: function(e) {
                    e.confirm ? wx.redirectTo({
                        url: "/package/pages/prereviewexam/prereviewexam?index=" + i + "&lessontype=" + o + "&lessonno=" + n + "&classtype=" + r + "&classlevel=" + l + "&lessonid=" + d + "&exam_id=" + u + "&part_id=" + t + "&version=" + p
                    }) : e.cancel;
                }
            });
        } else if (1 == s.type) {
            var h = s.url, v = s.isfull, x = s.iscanprogress;
            wx.redirectTo({
                url: "/package/pages/prerevideo/prerevideo?videourl=" + h + "&index=" + (i + 1) + "&lessontype=" + o + "&lessonno=" + n + "&classtype=" + r + "&classlevel=" + l + "&lessonid=" + d + "&isfull=" + v + "&iscanprogress=" + x + "&version=" + p
            });
        } else if (3 == s.type) {
            var w = s.bookid;
            a >= 80 || 0 == a ? wx.redirectTo({
                url: "/package/pages/listenbook/listenbook?bookid=" + w + "&srctype=0&islesson=1&index=" + (i + 1) + "&lessontype=" + o + "&lessonno=" + n + "&classtype=" + r + "&classlevel=" + l + "&lessonid=" + d + "&version=" + p
            }) : wx.showModal({
                title: "温馨提示",
                content: "80分已上才算过关哦，再挑战一次吧！",
                confirmText: "好的",
                success: function(e) {
                    e.confirm ? wx.redirectTo({
                        url: "/package/pages/prereviewexam/prereviewexam?index=" + i + "&lessontype=" + o + "&lessonno=" + n + "&classtype=" + r + "&classlevel=" + l + "&exam_id=" + u + "&part_id=" + t + "&lessonid=" + d + "&version=" + p
                    }) : e.cancel;
                }
            });
        } else if (4 == s.type) {
            var g = s.bookid;
            wx.redirectTo({
                url: "/package/pages/recordbook/recordbook?bookid=" + g + "&index=" + (i + 1) + "&lessontype=" + o + "&lessonno=" + n + "&classtype=" + r + "&classlevel=" + l + "&lessonid=" + d + "&version=" + p
            });
        } else if (5 == s.type) {
            g = s.bookid;           
        } else if (6 == s.type) {
            g = s.bookid;
            wx.redirectTo({
                url: "/package/pages/talkbook/talkbook?bookid=" + g + "&index=" + (i + 1) + "&lessontype=" + o + "&lessonno=" + n + "&classtype=" + r + "&classlevel=" + l + "&lessonid=" + d + "&version=" + p
            });
        }
    },
    goToNextPart2: function() {
        var e = this.data.nextPartInfo, s = this.data.thisPartInfo, a = e.bookid, t = this.data.score, i = s.examid, o = s.partid, n = this.data.lock, r = this.data.lessontype, l = this.data.lessonno, d = this.data.classtype, p = this.data.classlevel, c = this.data.lessonid;
        t >= 80 ? wx.redirectTo({
            url: "/package/pages/listenbook/listenbook?bookid=" + a + "&srctype=0&islesson=1&index=" + (n + 1) + "&lessontype=" + r + "&lessonno=" + l + "&classtype=" + d + "&classlevel=" + p + "&lessonid=" + c + "&version=" + version
        }) : wx.showModal({
            title: "温馨提示",
            content: "80分已上才算过关哦，再挑战一次吧！",
            confirmText: "好的",
            success: function(e) {
                e.confirm ? wx.redirectTo({
                    url: "/package/pages/prereviewexam/prereviewexam?index=" + n + "&lessontype=" + r + "&lessonno=" + l + "&classtype=" + d + "&classlevel=" + p + "&exam_id=" + i + "&part_id=" + o + "&lessonid=" + c + "&version=" + version
                }) : e.cancel;
            }
        });
    },
    againPart: function() {
        var e = this.data.curpart, s = this.data.videourl, a = this.data.index, t = this.data.isfull, i = this.data.iscanprogress, o = this.data.exam_id, n = this.data.part_id, r = (a = this.data.lock, 
        this.data.lessonno), l = this.data.classtype, d = this.data.classlevel, p = this.data.lessontype, c = this.data.lessonid, u = this.data.version, h = this.data.bookid, v = (this.data.srctype, 
        this.data.islesson, this.data.lock), x = "";
        x = "video" == e ? "/package/pages/prerevideo/prerevideo?index=" + a + "&lessontype=" + p + "&lessonno=" + r + "&classtype=" + l + "&classlevel=" + d + "&videourl=" + s + "&lessonid=" + c + "&isfull=" + t + "&iscanprogress=" + i + "&version=" + u : "listenbook" == e ? "/package/pages/listenbook/listenbook?bookid=" + h + "&srctype=0&islesson=1&classtype=" + l + "&classlevel=" + d + "&lessonno=" + r + "&lessontype=" + p + "&lessonid=" + c + "&lock=" + v + "&version=" + u : "recordbook" == e ? "/package/pages/recordbook/recordbook?bookid=" + h + "&classtype=" + l + "&classlevel=" + d + "&lessonno=" + r + "&lessontype=" + p + "&lessonid=" + c + "&lock=" + v + "&version=" + u : "talkbook" == e ? "/package/pages/talkbook/talkbook?bookid=" + h + "&classtype=" + l + "&classlevel=" + d + "&lessonno=" + r + "&lessontype=" + p + "&lessonid=" + c + "&lock=" + v + "&version=" + u : "/package/pages/prereviewexam/prereviewexam?index=" + a + "&lessontype=" + p + "&lessonno=" + r + "&classtype=" + l + "&classlevel=" + d + "&exam_id=" + o + "&part_id=" + n + "&lessonid=" + c + "&version=" + u, 
        wx.redirectTo({
            url: x
        });
    },
    audioAction: function(e, s) {
        e.src = s, e.play(), e.autoplay = !0, e.obeyMuteSwitch = !1, e.onPlay(function() {}), 
        e.onEnded(function() {}), e.onPause(function() {}), e.onStop(function() {});
    },
    examSum: function() {
        var e = this.data.exam_id, s = this.data.userid;
        console.log(s), wx.navigateTo({
            url: "/pages/eaxmsum/eaxmsum?exam_id=" + e + "&user_id=" + s
        });
    }
});