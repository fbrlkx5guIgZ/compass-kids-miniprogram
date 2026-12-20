var e = require("../../../utils/log.js");

const app = getApp()
Page({
    data: {
        playnum: 0,
        addPrereviewLockAPI: "https://api.example.com/Vapp/Prereview/addPrereviewLock",
        iscanprogress: !1,
        showplaybackRate: !0,
        playbackRatelist: [{
            name: "X0.8",
            value: .8
        }, {
            name: "正常",
            value: 1
        }, {
            name: "X1.2",
            value: 1.25
        }],
        playbackRateIndex: 1,
        videoSource: "",
        videoState: "loading",
        videoLoading: !0,
        videoLoadingLeaving: !1,
        videoBuffered: 0,
        videoBufferedKnown: !1,
        videoStatusTitle: "正在加载视频",
        videoStatusHint: "首次播放可能需要一点时间",
        base: app.globalData.base
    },
    onLoad: function (e) {
        // debugger
        // 0 != e.videourl && 0 != e.lessontype || wx.navigateBack();
        if (!Object.keys(e).length) {
            e = {
                "index": "0",
                "lessontype": "1",
                "lessonno": "16",
                "classtype": "2",
                "classlevel": "4",
                "videourl": "https://media.example.com/K2B-16-yuxishipin-3-A.mp4",
                "lessonid": "460132",
                "isfull": "0",
                "version": "2",
                "title": "导学视频",
                "iscanprogress": "true"
            }
        }
        var t = e.videourl,
            s = parseInt(e.index),
            a = e.lessontype,
            i = e.lessonno,
            o = e.classtype,
            n = e.classlevel,
            l = e.lessonid,
            d = e.isfull,
            r = "false" != e.iscanprogress,
            c = e.version,
            u = e.title;
        wx.setNavigationBarTitle({
            title: u
        }), this.setData({
            videourl: t,
            index: s,
            lessontype: a,
            lessonno: i,
            classtype: o,
            classlevel: n,
            isfull: d,
            lessonid: l,
            iscanprogress: r,
            videoSource: t,
            version: c
        });
    },
    onReady: function () {
        this.videoContext = wx.createVideoContext("prerevideo"), this.startVideoHealthTimer(), this.openVideoFullscreen();
    },
    onShow: function () {
        this.videoContext && (this.data.videoSource ? "error" != this.data.videoState && this.videoContext.play() : this.prepareVideo());
        this.addPrereviewLock();
    },
    onHide: function () {
        this.cancelVideoAsync();
    },
    onUnload: function () {
        this.cancelVideoAsync();
    },
    onPullDownRefresh: function () {},
    onReachBottom: function () {},
    onShareAppMessage: function () {},
    videoend: function (t) {
        e.info("预复习视频结束,执行跳转请求"), this.addPrereviewLock(1);
    },
    videoWaiting: function () {
        if (!this.data.videoSource || "error" == this.data.videoState) return;
        clearTimeout(this.videoLoadingTimer), clearTimeout(this.videoHealthTimer);
        this.setData({
            videoState: "stalled",
            videoLoading: !0,
            videoLoadingLeaving: !1,
            videoStatusTitle: "视频正在缓冲",
            videoStatusHint: "网络较慢时请稍候"
        });
        this.startVideoHealthTimer();
    },
    videoProgress: function (e) {
        var t = Math.max(0, Math.min(100, Math.round(e.detail.buffered || 0)));
        this.setData({
            videoBuffered: t,
            videoBufferedKnown: t > 0
        });
    },
    videoPlaying: function () {
        var e = this;
        clearTimeout(this.videoLoadingTimer), clearTimeout(this.videoHealthTimer), this.setData({
            videoState: "playing",
            videoLoadingLeaving: !0
        }), this.videoLoadingTimer = setTimeout(function () {
            e.setData({
                videoLoading: !1,
                videoLoadingLeaving: !1
            });
        }, 220);
    },
    videoError: function () {
        if (!this.data.videoSource) return;
        this.showVideoLoadError("视频暂时无法播放", "资源格式不受支持或播放服务异常");
    },
    startVideoHealthTimer: function () {
        var e = this;
        clearTimeout(this.videoHealthTimer), this.videoHealthTimer = setTimeout(function () {
            e.probeVideo();
        }, 1e4);
    },
    prepareVideo: function () {
        var e = this;
        this.cancelVideoAsync(), this.setData({
            videoSource: "",
            videoState: "loading",
            videoLoading: !0,
            videoLoadingLeaving: !1,
            videoBuffered: 0,
            videoBufferedKnown: !1,
            videoStatusTitle: "正在重新加载视频",
            videoStatusHint: "请稍候"
        }, function () {
            e.setData({
                videoSource: e.data.videourl
            }), e.startVideoHealthTimer();
        });
    },
    probeVideo: function () {
        var t = this,
            s = (this.videoProbeGeneration || 0) + 1;
        this.videoProbeGeneration = s, this.videoProbeTask && this.videoProbeTask.abort(), this.setData({
            videoStatusHint: "正在检查视频服务"
        }), this.videoProbeTask = wx.request({
            url: this.data.videourl,
            method: "GET",
            header: {
                Range: "bytes=0-0"
            },
            responseType: "arraybuffer",
            timeout: 5e3,
            success: function (a) {
                if (s != t.videoProbeGeneration) return;
                206 == a.statusCode ? t.setData({
                    videoStatusHint: "视频服务已连接，仍在缓冲"
                }) : 403 == a.statusCode ? t.showVideoLoadError("视频资源无权访问", "请联系管理员检查媒体权限") : 404 == a.statusCode ? t.showVideoLoadError("视频资源不存在", "请联系管理员检查课程资源") : t.showVideoLoadError("视频服务响应异常", "请稍后重试");
            },
            fail: function (a) {
                if (s != t.videoProbeGeneration) return;
                /url not in domain list/i.test(a.errMsg || "") ? t.setData({
                    videoStatusHint: "播放器仍在尝试连接"
                }) : t.showVideoLoadError("视频服务连接失败", "请检查网络后重试");
            },
            complete: function () {
                s == t.videoProbeGeneration && (t.videoProbeTask = null);
            }
        });
    },
    showVideoLoadError: function (e, t) {
        clearTimeout(this.videoLoadingTimer), clearTimeout(this.videoHealthTimer), this.videoProbeTask && this.videoProbeTask.abort(), this.setData({
            videoState: "error",
            videoLoading: !0,
            videoLoadingLeaving: !1,
            videoStatusTitle: e,
            videoStatusHint: t
        });
    },
    retryVideo: function () {
        this.prepareVideo();
    },
    cancelVideoAsync: function () {
        clearTimeout(this.videoLoadingTimer), clearTimeout(this.videoHealthTimer), this.videoProbeGeneration = (this.videoProbeGeneration || 0) + 1, this.videoProbeTask && this.videoProbeTask.abort(), this.videoProbeTask = null;
    },
    openVideoFullscreen: function () {
        var e = this.data.lessontype,
            t = this.data.isfull;
        1 == t && (this.videoContext.requestFullScreen({
            direction: 1 == e ? 0 : 90
        }), this.videoContext.hideStatusBar());
    },
    fullscrennchange: function (e) {},
    toggleshowplaybackRate: function (e) {
        console.log(e), this.setData({
            showplaybackRate: e.detail.show
        });
    },
    toggleplaybackRate: function (e) {
        var t = this.data.playbackRatelist,
            s = e.currentTarget.dataset.index;
        ++s > t.length - 1 && (s = 0);
        var a = t[s].value;
        this.videoContext.playbackRate(a), console.log(s), this.setData({
            playbackRateIndex: s
        });
    },
    addPrereviewLock: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            s = this.data.addPrereviewLockAPI,
            a = this.data.lessonno,
            i = this.data.lessonid,
            o = this.data.classtype,
            n = this.data.classlevel,
            l = this.data.lessontype,
            d = this.data.videourl,
            r = this.data.version,
            c = this.data.index,
            u = this.data.isfull,
            v = !0,
            h = this.data.index + 1,
            p = wx.getStorageSync("zread_userid"),
            w = app.globalData.token;
        app.request({
            url: s,
            data: {
                token: w,
                lessonno: a,
                classtype: o,
                level: n,
                lessonid: i,
                type: l,
                lock: h
            },
            success: function (s) {
                200 == s.statusCode && 1 == t && (e.info("预复习视频结束,跳转请求返回成功"), wx.redirectTo({
                    url: "/package/pages/prereviewexamend/prereviewexamend?lock=" + (h - 1) + "&userid=" + p + "&lessontype=" + l + "&lessonno=" + a + "&classtype=" + o + "&lessonid=" + i + "&classlevel=" + n + "&curpart=video&videourl=" + d + "&index=" + c + "&isfull=" + u + "&version=" + r + "&iscanprogress=" + v
                }));
            }
        });
    }
});
