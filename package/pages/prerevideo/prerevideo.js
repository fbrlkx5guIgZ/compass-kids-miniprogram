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
                "videourl": "https://resources.example.com/K2B-16-yuxishipin-3-A.mp4",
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
            version: c
        });
    },
    onReady: function () {},
    onShow: function () {
        var e = this.data.lessontype,
            t = this.data.isfull;
        this.videoContext = wx.createVideoContext("prerevideo"), this.videoContext.play(),
            1 == t && (1 == e ? (this.videoContext.requestFullScreen({
                direction: 0
            }), this.videoContext.hideStatusBar()) : (this.videoContext.requestFullScreen({
                direction: 90
            }), this.videoContext.hideStatusBar())), this.addPrereviewLock();
    },
    onHide: function () {},
    onUnload: function () {},
    onPullDownRefresh: function () {},
    onReachBottom: function () {},
    onShareAppMessage: function () {},
    videoend: function (t) {
        e.info("预复习视频结束,执行跳转请求"), this.addPrereviewLock(1);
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
