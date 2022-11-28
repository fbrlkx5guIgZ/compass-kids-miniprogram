var t = require("../../@babel/runtime/helpers/defineProperty"), a = require("../../utils/qiniuUploader.js");

const app = getApp()
Page({
    data: {
        daydetail: [],
        dayIndex: 0,
        inteNotice: !1,
        weekIndex: 0,
        showDate: "2021年2月",
        taskData: {},
        minTime: 0,
        toweek: 0,
        showTip: !1,
        pictrues: [],
        VideoUrl: "",
        learnxd: "",
        showInputBox: !1,
        showsignbtn: !1,
        showsignlistbtn: !1,
        showUploadList: [],
        haveselect: !1,
        showListType: null
    },
    onLoad: function(t) {},
    onReady: function() {},
    onShow: function() {
        var t = this;
        a.init({
            region: "ECN",
            uptokenURL: "https://api.example.com/Api/Qiniu/getUploadTokenNkImg",
            domain: "https://resources.example.com",
            shouldUseQiniuFileName: !0
        }), this.getDailyTaskDetail(function(a) {
            t.setData({
                daydetail: a.data.data,
                taskData: a.data.data[a.data.weekno],
                dayIndex: a.data.weekno,
                showDate: a.data.showDate,
                today: a.data.today,
                minTime: a.data.minTime,
                toweek: a.data.toweek
            });
            var e = a.data.data[a.data.weekno].signInfo;
            0 == e.length || 0 != t.data.pictrues.length || t.data.VideoUrl || t.setData({
                learnxd: e.content,
                pictrues: e.imgurls,
                VideoUrl: e.videourl
            });
        });
    },
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {},
    getDailyTaskDetail: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "", a = app.globalData.token || "", e = this.data.weekIndex;
        app.request({
            url: "https://api.example.com/Vapp/index/getDailyTaskDetail",
            data: {
                token: a,
                weekIndex: e
            },
            success: function(a) {
                200 == a.statusCode && t && t(a);
            }
        });
    },
    dayIndexChange: function(t) {
        var a = t.currentTarget.dataset.index, e = this.data.daydetail, i = this.data.today, s = this.data.minTime;
        if (!(e[a].daytime > i || e[a].daytime < s)) {
            var n = e[a].signInfo;
            0 != n.length && this.setData({
                learnxd: n.content,
                pictrues: n.imgurls,
                VideoUrl: n.videourl
            }), this.setData({
                taskData: e[a],
                dayIndex: a
            });
        }
    },
    getInte: function(a) {
        var e = this, i = a.currentTarget.dataset.type, s = a.currentTarget.dataset.index, n = this.data.taskData.daytime;
        this.setInteflg(i, n, function(a) {
            var i = a.data.inte, n = a.data.inteText;
            e.setData(t({
                inteNotice: !0,
                inte: i,
                inteText: n
            }, "taskData.taskinfo[" + s + "].inteflg", 1), function() {
                for (var a, i = e.data.dayIndex, s = e.data.taskData.taskinfo, n = 0, o = 0; o < s.length; o++) 1 == s[o].inteflg && (n += 1);
                if (n == s.length) var d = 2; else d = 1;
                e.setData((t(a = {}, "daydetail[" + i + "].status", d), t(a, "daydetail[" + i + "].taskcomp", n), 
                a));
            });
        });
    },
    setInteflg: function(t, a) {
        var e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "", i = app.globalData.token || "";
        app.request({
            url: "https://api.example.com/Vapp/Index/setInteflg",
            data: {
                token: i,
                type: t,
                day: a
            },
            success: function(t) {
                200 == t.statusCode && e && e(t);
            }
        });
    },
    gotoComp: function(t) {
        var a = t.currentTarget.dataset.type;
        1 == a || 2 == a ? wx.navigateTo({
            url: "/pages/comVideoplay?type=" + a
        }) : 3 == a && wx.navigateTo({
            url: "/pages/audioplayer2/player"
        });
    },
    changeweekIndex: function(t) {
        var a = this, e = t.currentTarget.dataset.type, i = this.data.weekIndex;
        if (1 == e) {
            if (++i > 0) return;
        } else if (--i < -52) return void wx.showModal({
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
            weekIndex: i
        }, function() {
            a.getDailyTaskDetail(function(t) {
                a.setData({
                    daydetail: t.data.data,
                    showDate: t.data.showDate,
                    today: t.data.today,
                    minTime: t.data.minTime
                });
            });
        });
    },
    inteClose: function() {
        this.setData({
            inteNotice: !1
        });
    },
    showtips: function() {
        var t = this.data.showTip;
        this.setData({
            showTip: !t
        });
    },
    uploadvide: function() {
        var t = this;
        wx.chooseVideo({
            sourceType: [ "album", "camera" ],
            compressed: !1,
            success: function(a) {
                if (a.size > 209715200) wx.showModal({
                    content: "视频大小限制200M,请不要超过限制大小",
                    showCancel: !1,
                    confirmText: "我知道了",
                    confirmColor: "#1edd14",
                    success: function(t) {}
                }); else {
                    wx.showLoading({
                        title: "上传中……",
                        mask: !0
                    });
                    var e = a.tempFilePath;
                    t.uploadQiniu(e, function(a) {
                        wx.hideLoading();
                        var e = a.fileUrl;
                        t.setData({
                            VideoUrl: e
                        });
                    });
                }
            },
            fail: function(t) {
                wx.hideLoading(), wx.showToast({
                    title: "上传失败了，稍后再试吧",
                    icon: "none"
                }), console.log("上传视频失败：" + t.errMsg);
            }
        });
    },
    uploadimg: function() {
        var t = this, a = this.data.pictrues;
        console.log(a);
        var e = parseInt(9 - a.length);
        wx.chooseImage({
            count: e,
            sizeType: [ "original", "compressed" ],
            sourceType: [ "album", "camera" ],
            success: function(e) {
                var i = e.tempFilePaths;
                wx.showLoading({
                    title: "上传中……",
                    mask: !0
                });
                for (var s = 0; s < i.length; s++) t.uploadQiniu(i[s], function(e) {
                    console.log(a), a.push(e.fileUrl), console.log(a), t.setData({
                        pictrues: a
                    });
                });
                wx.hideLoading();
            }
        });
    },
    uploadQiniu: function(t) {
        var e = this, i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        a.upload(t, function(t) {
            console.log("七牛云上传成功，视频地址：" + t.fileUrl), i && i(t);
        }, function(t) {
            wx.hideLoading(), wx.showToast({
                icon: "fail",
                title: "上传失败"
            });
        }, null, function(t) {}, function(t) {
            return e.setData({
                cancelTask: t
            });
        });
    },
    toggleSign: function() {
        this.setData({
            showInputBox: !this.data.showInputBox
        });
    },
    signConfirm: function() {
        var t = this, a = app.globalData.token || "", e = this.data.learnxd, i = this.data.VideoUrl, s = this.data.pictrues, n = this.data.taskData.daytime;
        (e || i || 0 != s.length) && (s = s.join(";"), wx.showLoading({
            mask: !0
        }), app.request({
            url: "https://api.example.com/Vapp/Index/DailySignAction",
            data: {
                token: a,
                content: e,
                videourl: i,
                pictrues: s,
                day: n
            },
            success: function(a) {
                wx.hideLoading(), 200 == a.statusCode ? (t.toggleSign(), t.setData({
                    showsignbtn: !1,
                    pictrues: [],
                    VideoUrl: "",
                    learnxd: ""
                }), wx.showToast({
                    title: "打卡成功！"
                }), t.gotoSignList()) : wx.showToast({
                    title: "网络出错了，稍后再试哦",
                    icon: "none"
                });
            },
            fail: function() {
                wx.hideLoading(), wx.showToast({
                    title: "网络出错了，稍后再试哦",
                    icon: "none"
                });
            }
        }));
    },
    learnxdInput: function(t) {
        var a = t.detail.value;
        this.setData({
            learnxd: a
        });
    },
    gotoSignList: function() {
        wx.navigateTo({
            url: "/pages/signList/signList"
        });
    },
    showImgList: function() {
        for (var t = this.data.pictrues, a = [], e = 0; e < t.length; e++) {
            var i = {};
            i.poster = t[e], i.url = t[e], i.type = "image", i.status = !1, a.push(i);
        }
        this.setData({
            showUploadList: a,
            showListType: 1
        });
    },
    showVideoList: function() {
        var t = this.data.VideoUrl, a = [], e = {};
        e.poster = t + "?vframe/jpg/w/375/offset/1", e.url = t, e.type = "video", e.status = !1, 
        a.push(e), this.setData({
            showUploadList: a,
            showListType: 2
        });
    },
    delShowList: function() {
        if (this.data.haveselect) {
            for (var t = this.data.showUploadList, a = [], e = [], i = 0; i < t.length; i++) t[i].status || (a.push(t[i]), 
            e.push(t[i].url));
            1 == this.data.showListType ? this.setData({
                showUploadList: a,
                pictrues: e
            }) : this.setData({
                showUploadList: t,
                VideoUrl: ""
            });
        }
    },
    cancelShowList: function() {
        this.setData({
            showUploadList: [],
            haveselect: !1,
            showListType: null
        });
    },
    toggleUploadItem: function(a) {
        var e = this, i = a.currentTarget.dataset.index, s = !this.data.showUploadList[i].status;
        this.setData(t({}, "showUploadList[" + i + "].status", s), function() {
            for (var t = !1, a = e.data.showUploadList, i = 0; i < a.length; i++) if (a[i].status) {
                t = !0;
                break;
            }
            e.setData({
                haveselect: t
            });
        });
    },
    previewShowList: function(t) {
        var a = t.currentTarget.dataset.index, e = this.data.showUploadList;
        wx.previewMedia({
            sources: e,
            current: a
        });
    }
});
