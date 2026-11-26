var a = require("../../@babel/runtime/helpers/defineProperty");

const app = getApp()
Page(a({
    data: {
        navimg: '/static/navimg.png',
        imgUrls: [],
        indicatorDots: !0,
        autoplay: !0,
        circular: !0,
        interval: 5e3,
        duration: 1500,
        indicatorcolor: "#fff",
        indicatoractivecolor: "#888",
        mynavigate: [{
            page: "灵耳朵",
            pageurl: "/pages/audioplayer2/player",
            iconUrl: "/static/fm.png",
            type: "navigate",
            display: !0
        }, {
            page: "专属码",
            pageurl: "../index/exqrcode",
            iconUrl: "/static/index_sc.png",
            type: "navigate",
            display: !0
        }, {
            page: "排行榜",
            pageurl: "/pages/integralrank/integralrank",
            iconUrl: "/static/index_rank.png",
            type: "navigate",
            display: !0
        }, {
            page: "读绘本",
            pageurl: "",
            iconUrl: "/static/index_hb.png",
            display: !0
        }],
        optionsDisplay: !1,
        modalData: [],
        inteNotice: !1,
        showViewModal: !1,
        showViewModalMask: !1,
        isstu: !1,
        isspuser: !1
    },
    onLoad: function (a) {},
    onReady: function () {},
    onShow: function () {
        var a = this,
            t = app.globalData.token || "",
            e = app.globalData.token || !1;
        this.setData({
            isspuser: e
        }), app.request({
            url: "https://www.compass-kids.com/Vapp/index/getIndexData",
            data: {
                token: app.globalData.token
            },
            success: function (t) {
                // debugger
                var e = t.data.data,
                    i = t.data.modalData,
                    n = t.data.isstu;
                a.setData({
                    isstu: n
                });
                var s = app.globalData.token,
                    o = app.globalData.token,
                    r = t.data.dailyData,
                    d = t.data.articleData;
                r && a.setData({
                    dailydata: r
                }), d && a.setData({
                    articledata: d
                }), 0 == a.data.imgUrls.length && a.setData({
                    imgUrls: e
                }), 0 == a.data.modalData.length && a.setData({
                    modalData: i
                });
                var l = a.data.modalData.state;
                (s > 3 && s < 7 && o > 1 && 1 == l || 92 == s && o > 1 && 1 == l) && (a.setData({
                    showViewModal: !0
                }), 0 == a.data.modalData.susstate && a.setData({
                    showViewModalMask: !0
                }));
            }
        }), t && app.request({
            url: "https://www.compass-kids.com/Vapp/Prereview/checkNoNoticeInte",
            data: {
                token: t
            },
            success: function (e) {
                if (200 == e.statusCode) {
                    var i = e.data.inte,
                        n = e.data.inteText;
                    a.setData({
                        inteNotice: !0,
                        inte: i,
                        inteText: n
                    }), app.request({
                        url: "https://www.compass-kids.com/Vapp/prereview/noticeInteAction",
                        data: {
                            token: t
                        },
                        success: function (a) {
                            200 == a.statusCode && console.log("积分已经通知");
                        }
                    });
                }
            }
        });
    },
    onHide: function () {},
    onUnload: function () {},
    clickNavimg: function (a) {
        var t = a.currentTarget.dataset.id,
            e = a.currentTarget.dataset.title,
            i = a.currentTarget.dataset.type,
            n = a.currentTarget.dataset.url;
        1 == i ? wx.navigateTo({
            url: n
        }) : wx.navigateTo({
            url: "/pages/comwebview?title=" + e + "&id=" + t
        });
    },
    gotoarticle: function (a) {
        var t = a.currentTarget.dataset.id;
        wx.navigateTo({
            url: "/pages/comwebview?title=学习之星&id=" + t
        });
    },
    gkzx: function () {
        wx.previewImage({
            current: "https://img.nicekid.com/jiubanzixun.png",
            urls: ["https://img.nicekid.com/jiubanzixun.png"]
        });
    },
    inteClose: function () {
        this.setData({
            inteNotice: !1
        });
    },
    onShareAppMessage: function () {
        return {
            title: "Compass Kids",
            path: "/pages/lessonindex/lessonindex",
            imageUrl: "https://www.compass-kids.com/Public/new/dm/share-img.jpg"
        };
    },
    closeModal: function (t) {
        var e;
        if (0 != this.data.modalData.suspension && 1 != this.data.modalData.susstate) {
            if (this.data.modalData.susanima.length > 0) {
                var i = this.data.modalData.susanima;
                if (t.time) var n = t.time;
                else n = this.data.modalData.animatime;
                this.animate(".viewmodal", i, n, function () {
                    var t;
                    this.setData((a(t = {}, "modalData.susstate", 1), a(t, "showViewModalMask", !1),
                        t));
                }.bind(this));
            }
        } else this.setData((a(e = {}, "modalData.state", 0), a(e, "showViewModal", !1),
            a(e, "showViewModalMask", !1), e));
    },
    tapModalContent: function () {
        if (1 == this.data.modalData.susstate) {
            var t;
            this.setData((a(t = {}, "modalData.state", 1), a(t, "showViewModal", !0), a(t, "showViewModalMask", !1),
                t));
        } else {
            var e = {
                time: 1
            };
            this.closeModal(e);
        }
        // debugger
        wx.navigateTo({
            url: "/pages/comwebview?title=" + this.data.modalData.title + "&id=" + this.data.modalData.webViewId
        });
    },
    gotoTaskDetail: function () {
        wx.navigateTo({
            url: "/pages/dailytask/dailytask"
        });
    },
    gotoComVideoPlay: function (a) {
        var t = a.currentTarget.dataset.type;
        wx.navigateTo({
            url: "/pages/comVideoplay?type=" + t
        });
    },
    gotoFMPlay: function () {
        wx.navigateTo({
            url: "/pages/audioplayer2/player"
        });
    },
    gotoVideoLibrary: function (a) {
        var t = app.globalData.token || 0;
        t > 6 && t < 9 ? t = 7 : t > 8 && t < 11 ? t = 9 : t > 10 && t < 14 ? t = 11 : t > 13 && t < 17 ? t = 14 : t > 16 && t < 20 ? t = 17 : t > 19 && t < 23 ? t = 20 : t > 22 && t < 26 && (t = 23);
        var e = a.currentTarget.dataset.index;
        wx.navigateTo({
            url: "/pages/videoLibrary?levelIndex=" + t + "&atypeIndex=" + e
        });
    },
    getInte: function (t) {
        var e = this,
            i = t.currentTarget.dataset.type;
        0 != t.currentTarget.dataset.status ? this.setInteflg(i, function (t) {
            if (1 == i) var n = "wData";
            else if (2 == i) n = "rData";
            else if (3 == i) n = "lData";
            var s = t.data.inte,
                o = t.data.inteText;
            e.setData(a({
                inteNotice: !0,
                inte: s,
                inteText: o
            }, "dailydata." + n + ".inteflg", 1));
        }) : wx.showModal({
            title: "提示",
            content: "还没有完成每日任务哦，快去完成任务再来领取吧",
            confirmText: "去完成",
            showCancel: !0,
            confirmColor: "#1edd14",
            success: function (a) {
                if (a.confirm) i < 3 ? wx.navigateTo({
                    url: "/pages/comVideoplay?type=" + i
                }) : wx.navigateTo({
                    url: "/pages/audioplayer2/player"
                });
                else if (a.cancel) return;
            }
        });
    },
    setInteflg: function (a) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
            e = app.globalData.token || "";
        app.request({
            url: "https://www.compass-kids.com/Vapp/Index/setInteflg",
            data: {
                token: e,
                type: a
            },
            success: function (a) {
                200 == a.statusCode && t && t(a);
            }
        });
    },
    gotoLesson: function () {
        wx.navigateTo({
            url: "/pages/mylesson/mylesson"
        });
    },
    getVideoListRand: function () {
        var a = app.globalData.token || 0;
        wx.navigateTo({
            url: "/pages/videoLibrary?levelIndex=" + a
        });
    }
}, "inteClose", function () {
    this.setData({
        inteNotice: !1
    });
}));