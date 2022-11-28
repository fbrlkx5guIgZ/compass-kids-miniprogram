var e = !1;

const app = getApp()
Page({
    data: {
        levelIndex: 999,
        atypeIndex: 999,
        hideSelector: !1,
        showAtype: "",
        showtips: !1,
        atypedesArr: [],
        recordList: [],
        showRecordList: !1,
        placeholder: "",
        recordPage: 1,
        isend: 0,
        loading: !0
    },
    onLoad: function (e) {
        e.levelIndex && this.setData({
            levelIndex: e.levelIndex
        }), e.atypeIndex && this.setData({
            atypeIndex: e.atypeIndex
        }), this.animationsidebar = wx.createAnimation({
            duration: 300
        });
    },
    onReady: function () {
        var e = wx.getSystemInfoSync().windowHeight;
        this.setData({
            client_height: e
        });
    },
    onShow: function () {
        var e = this,
            t = app.globalData.token || null;
        t ? (this.setData({
            token: t.userid
        }), this.getSeletctor(), this.getVideoList(function (t) {
            e.setData({
                placeholder: t.data.placeholder
            });
        })) : wx.navigateTo({

        });
    },
    onHide: function () {},
    onUnload: function () {},
    onPullDownRefresh: function () {},
    onReachBottom: function () {},
    onPageScroll: function (e) {
        var t = this,
            a = e.scrollTop;
        wx.createSelectorQuery().select(".header-sx").boundingClientRect(function (e) {
            a > e.height ? t.data.hideSelector || t.setData({
                hideSelector: !0
            }) : t.data.hideSelector && t.setData({
                hideSelector: !1
            });
        }).exec();
    },
    onShareAppMessage: function () {
        return {
            title: "动画图书馆"
        };
    },
    gotodetail: function (e) {
        var t = e.currentTarget.dataset.index,
            a = e.currentTarget.dataset.atype,
            i = this.data.videolist[a][t].id,
            n = this.data.levelIndex;
        wx.navigateTo({
            url: "/pages/intemalldetail?pid=" + i + "&levelIndex=" + n
        });
    },
    seriesSelectorChange: function (e) {
        var t = this,
            a = e.currentTarget.dataset.index;
        this.setData({
            seriesIndex: a
        }, function () {
            t.getVideoList();
        });
    },
    themeSelectorChange: function (e) {
        var t = this,
            a = e.currentTarget.dataset.index;
        this.setData({
            themeIndex: a
        }, function () {
            t.getVideoList();
        });
    },
    styleSelectorChange: function (e) {
        var t = this,
            a = e.currentTarget.dataset.index;
        this.setData({
            styleIndex: a
        }, function () {
            t.getVideoList();
        });
    },
    levelSelectorChange: function (e) {
        var t = this,
            a = e.currentTarget.dataset.index;
        this.setData({
            levelIndex: a
        }, function () {
            t.getSeletctor(), t.getVideoList();
        });
    },
    atypeSelectorChange: function (e) {
        var t = this,
            a = e.currentTarget.dataset.index;
        console.log(a), this.setData({
            atypeIndex: a
        }, function () {
            t.getVideoList();
        });
    },
    typeSelectorChange: function (e) {
        var t = this,
            a = e.currentTarget.dataset.index;
        this.setData({
            typeIndex: a
        }, function () {
            t.getVideoList();
        });
    },
    lockSelectorChange: function (e) {
        var t = this,
            a = e.currentTarget.dataset.index;
        this.setData({
            lockIndex: a
        }, function () {
            t.getVideoList();
        });
    },
    toSelector: function () {
        wx.pageScrollTo({
            scrollTop: 0
        });
    },
    getSeletctor: function () {
        var e = this,
            t = this.data.levelIndex;
        app.request({
            url: "https://api.example.com/Vapp/VideoLibrary/getVideoLibrarySelector",
            data: {
                level: t
            },
            success: function (t) {
                var a = t.data.atypearray,
                    i = t.data.levelarray,
                    n = t.data.freearray;
                wx.setStorageSync("freeInfo", n), e.setData({
                    atypeSelect: a,
                    levelSelect: i,
                    freeInfo: n
                });
            }
        });
    },
    getVideoList: function () {
        var e = this,
            t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            a = this.data.levelIndex,
            i = this.data.atypeIndex,
            n = app.globalData.token;
        app.request({
            url: "https://api.example.com/Vapp/VideoLibrary/getVideoList",
            data: {
                level: a,
                atype: i,
                token: n
            },
            success: function (a) {
                if (t && t(a), 200 == a.statusCode) {
                    var i = a.data.videolist;
                    e.setData({
                        videolist: i,
                        atypedesArr: a.data.atypedes,
                        loading: !1
                    });
                }
            }
        });
    },
    getAtypedes: function (e) {
        if (this.data.showtips) this.setData({
            showtips: !1
        });
        else {
            var t = e.currentTarget.dataset.type;
            this.setData({
                showAtype: t,
                showtips: !0
            });
        }
    },
    getPlayRecord: function (t) {
        var a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
            i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            n = this.data.userid;
        e = !0, app.request({
            url: "https://api.example.com/Vapp/VideoLibrary/getPalyRecord",
            data: {
                token: n,
                page: t,
                isend: i
            },
            success: function (t) {
                e = !1, a && a(t);
            },
            fail: function (t) {
                e = !1;
            }
        });
    },
    recordFilterChange: function (e) {
        var t = this,
            a = e.detail.value ? 0 : 1;
        this.getPlayRecord(1, function (e) {
            200 == e.statusCode && t.setData({
                recordList: e.data.list,
                recordPage: 1,
                isend: a
            });
        }, a);
    },
    toggleRecordList: function () {
        var e = this;
        if (this.data.showRecordList) this.sidebarOut();
        else if (this.data.recordList.length < 1) {
            var t = this.data.recordPage;
            this.getPlayRecord(t, function (t) {
                200 == t.statusCode && e.setData({
                    recordList: t.data.list
                }, function () {
                    e.sidebarIn();
                });
            });
        } else this.sidebarIn();
    },
    sidebarIn: function () {
        var e = this;
        this.animationsidebar.right("0").step(), this.setData({
            animationsidebar: this.animationsidebar.export()
        }, function () {
            e.setData({
                showRecordList: !0
            });
        });
    },
    sidebarOut: function () {
        var e = this;
        this.animationsidebar.right("-55%").step(), this.setData({
            animationsidebar: this.animationsidebar.export()
        }, function () {
            e.setData({
                showRecordList: !1
            });
        });
    },
    gotosearch: function () {
        wx.navigateTo({
            url: "/pages/Integralmall?placeholder=" + this.data / Integralmall ? placeholder + this.data.placeholder : ""
        });
    },
    gotoPlayRecord: function (e) {
        var t = parseInt(e.currentTarget.dataset.sort),
            a = e.currentTarget.dataset.pid,
            i = e.currentTarget.dataset.progress;
        wx.navigateTo({
            url: "/pages/intemalldetail?pid=" + a + "&eIndex=" + (t - 1) + "&progress=" + i
        });
    },
    recordScrollEnd: function (t) {
        var a = this;
        if (!e) {
            e = !0;
            var i = this.data.recordPage,
                n = this.data.isend;
            i += 1, this.getPlayRecord(i, function (e) {
                if (200 == e.statusCode) {
                    var t = a.data.recordList,
                        n = e.data.list;
                    n.length > 0 && (t = t.concat(n), a.setData({
                        recordList: t,
                        recordPage: i
                    }));
                }
            }, n);
        }
    }
});

