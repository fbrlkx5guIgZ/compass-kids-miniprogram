var t = require("../../../utils/weDownloadFile.js");

const app = getApp()
Page({
    data: {
        addPrereviewLockAPI: "https://www.compass-kids.com/Vapp/Prereview/addPrereviewLock",
        getPartListAPI: "https://www.compass-kids.com/Vapp/Prereview/getPrereviewResource",
        indicatorDots: !1,
        autoplay: !1,
        interval: 1500,
        duration: 1e3,
        diplayend: !1,
        isauto: !0,
        autosrc: "/static/auto.png",
        autotext: "自动",
        pagebtnsrc: "/static/receiver-4.png",
        pagebtntext: "原声",
        flagOriginalSound: !0,
        AlreadyObtained: !1,
        AlreadyObtainedShare: !1,
        swiperHeight: 300,
        pageShowHeight: 300,
        pagelist: {},
        isgolds: !1,
        ispunch: !1,
        upstyle: !1,
        isadd: !1,
        isphotoShow: !1,
        downloadFileArr: [],
        downloadProgress: 0,
        isdownload: !1
    },
    imageLoad: function (t) {
        var e = this.data.proportion,
            o = wx.getSystemInfoSync(),
            a = (o.windowWidth, o.windowHeight),
            n = t.detail.width;
        n < (d = t.detail.height) && (n *= 1 - (1.608 - e), d *= 1 - (1.608 - e));
        var i = n / d,
            s = o.windowWidth / 750,
            r = this.data.pagelist[0].pagetext;
        n > 500 * s && (n = r.length > 170 ? 400 * s : 500 * s);
        var d = n / i,
            c = this.data.pageShowHeight,
            l = (c = (a - 270 * s) / s, (a - 280 * s) / s),
            u = (l * s - d - 25) / s;
        l < 500 * s && r.length < 80 && (c = 500 * s), u < 100 && (u = (l * s - (d = (n = 460 * s) / i) - 25) / s),
            this.setData({
                swiperHeight: l,
                pximgwidth: n,
                pximgheight: d,
                pageShowHeight: c,
                textHeight: u
            });
    },
    onLoad: function (e) {
        // debugger
        if (!Object.keys(e).length) {
            e = {
                "index": "5",
                "lessontype": "1",
                "lessonno": "22",
                "classtype": "2",
                "classlevel": "2",
                "islesson": "3",
                "lessonid": "280706",
                "srctype": "0",
                "bookid": "895",
                "version": "1"
            }
        }
        var o = this,
            a = e.bookid,
            n = e.srctype,
            i = e.islesson,
            s = e.lessonno,
            r = e.classtype,
            d = e.classlevel,
            c = e.lessontype,
            l = e.lessonid,
            u = e.version,
            p = parseInt(e.index),
            h = app.globalData.token;
        if (h) {
            o.setData({
                bookid: a,
                token: h,
                srctype: n,
                islesson: i,
                lessonid: l,
                lessonno: s,
                classtype: r,
                classlevel: d,
                lessontype: c,
                lock: p,
                version: u
            }), 1 == c ? wx.setNavigationBarTitle({
                title: "词汇精听"
            }) : wx.setNavigationBarTitle({
                title: "听绘本"
            });
            app.globalData.token;
            app.request({
                url: "https://www.compass-kids.com/Vapp/Book/getBookSource",
                data: {
                    bookid: a
                },
                header: {
                    "content-type": "application/json",
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                method: "POST",
                success: function (e) {
                    if (console.log(e.data), 200 == e.statusCode) {
                        for (var a = e.data.source, n = a.length, i = e.data.user_img, s = a[0].pagetext, r = s.length, d = (e.data.collection,
                                e.data.book_info), c = [], l = 0; l < a.length; l++) c.push(a[l].pageaudio),
                            c.push(a[l].pageimg);
                        t.weDownloadFile(c, d.id, function () {
                            o.setData({
                                isdownload: !0
                            });
                        }, function () {
                            var t = o.data.downloadFileArr;
                            t.push(1);
                            var e = Math.floor(t.length / c.length * 100);
                            o.setData({
                                downloadFileArr: t,
                                downloadProgress: e
                            });
                            var n = wx.getFileSystemManager();
                            if (t.length == c.length) {
                                try {
                                    var i = n.readFileSync("".concat(wx.env.USER_DATA_PATH, "/book/book") + d.id + "_err.txt");
                                } catch (t) {
                                    try {
                                        n.writeFileSync("".concat(wx.env.USER_DATA_PATH, "/book/book") + d.id + ".txt", "1", "utf-8");
                                    } catch (t) {
                                        console.log(t);
                                    }
                                    for (var s = 0; s < a.length; s++) a[s].pageimgOriginal = a[s].pageimg, a[s].pageaudio = wx.env.USER_DATA_PATH + "/book/book" + d.id + "_" + (2 * s + 1) + ".mp3",
                                        a[s].pageimg = wx.env.USER_DATA_PATH + "/book/book" + d.id + "_" + (2 * s + 2) + ".jpg";
                                }
                                if (i) {
                                    for (s = 0; s < a.length; s++) a[s].pageimgOriginal = a[s].pageimg;
                                    try {
                                        n.rmdirSync("".concat(wx.env.USER_DATA_PATH, "/book"), !0);
                                    } catch (t) {
                                        console.log(t);
                                    }
                                }
                                setTimeout(function () {
                                    o.setData({
                                        downloadFinish: !0,
                                        isdownload: !1,
                                        pagelist: a
                                    }, function () {
                                        var t = a[0].pageaudio;
                                        o.innerAudioContext = wx.createInnerAudioContext(), o.audioAction(t);
                                    });
                                }, 1e3);
                            }
                        }, function () {
                            for (var t = 0; t < a.length; t++) a[t].pageimgOriginal = a[t].pageimg, a[t].pageaudio = wx.env.USER_DATA_PATH + "/book/book" + d.id + "_" + (2 * t + 1) + ".mp3",
                                a[t].pageimg = wx.env.USER_DATA_PATH + "/book/book" + d.id + "_" + (2 * t + 2) + ".jpg";
                            console.log(a)
                            // debugger
                            o.setData({
                                downloadFinish: !0,
                                pagelist: a
                            }, function () {
                                var t = a[0].pageaudio;
                                o.innerAudioContext = wx.createInnerAudioContext(), o.audioAction(t);
                            });
                        }, function () {
                            var t = o.data.downloadFileArr;
                            t.push(1);
                            var e = Math.floor(t.length / c.length * 100);
                            o.setData({
                                downloadFileArr: t,
                                downloadProgress: e
                            });
                            var n = wx.getFileSystemManager();
                            if (t.length == c.length) {
                                for (var i = 0; i < a.length; i++) a[i].pageimgOriginal = a[i].pageimg;
                                try {
                                    n.rmdirSync("".concat(wx.env.USER_DATA_PATH, "/book"), !0);
                                } catch (t) {
                                    console.log(t);
                                }
                                setTimeout(function () {
                                    o.setData({
                                        downloadFinish: !0,
                                        isdownload: !1,
                                        pagelist: a
                                    }, function () {
                                        var t = a[0].pageaudio;
                                        o.innerAudioContext = wx.createInnerAudioContext(), o.audioAction(t);
                                    });
                                }, 1e3);
                            }
                        });
                        o.setData({
                            endsrc: "../../../images/end.jpg",
                            pagelist: a,
                            user_img: i,
                            current_text: s,
                            current_text_length: r,
                            pagelength: n,
                            currentPage: 1,
                            book_info: d
                        });
                    } else wx.showToast({
                        title: e.data.error,
                        icon: "none",
                        duration: 2e3
                    });
                }
            });
        } else wx.navigateTo({

        });
    },
    onReady: function () {
        var t = this;
        wx.getSystemInfo({
            success: function (e) {
                var o = e.windowWidth,
                    a = e.windowHeight;
                t.setData({
                    windowHeight: a,
                    proportion: a / o,
                    windowWidth: o
                });
            }
        });
        var e = this.data.pagelist;
        console.log(new Date().getTime());
        for (var o = 0; o < e.length; o++) wx.downloadFile({
            url: e[o].pageimg,
            filePath: wx.env.USER_DATA_PATH + "/lessonbook307_" + o + ".jpg",
            success: function (t) {
                200 === t.statusCode ? (console.log(new Date().getTime()), console.log(t.filePath)) : console.log(t.error);
            },
            fail: function (t) {
                console.log(t.error);
            }
        });
    },
    onShow: function () {
        var t = this,
            e = this.data.bookid,
            o = wx.getStorageSync("zread_userid");
        app.request({
            url: "https://www.compass-kids.com/Vapp/Book/isCollection",
            data: {
                bookid: e,
                token: o
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (e) {
                200 == e.statusCode ? t.setData({
                    collectionsrc: "/static/end-collection-activity.png",
                    collectionisadd: !0
                }) : 404 == e.statusCode && t.setData({
                    collectionsrc: "/static/end-collection.png",
                    collectionisadd: !1
                });
            }
        });
        var a = wx.createAnimation({
            duration: 1e3,
            timingFunction: "ease",
            delay: 100
        });
        this.animation = a, a.scale(1.4, 1.4).step(), this.setData({
            animationData: a.export()
        }), setTimeout(function () {
            a.scale(1, 1).step(), this.setData({
                animationData: a.export()
            });
        }.bind(this), 1e3);
    },
    onHide: function () {
        this.innerAudioContext.stop();
    },
    onUnload: function () {
        wx.getFileSystemManager();
        this.innerAudioContext.destroy();
    },
    autoToManual: function () {
        var t = this.data.autosrc,
            e = this.data.autotext,
            o = this.data.isauto,
            a = this.data.autoplay;
        o ? (t = "/static/manual.png", e = "手动") : (a = !0, t = "/static/auto.png",
            e = "自动"), o = !o, this.setData({
            autoplay: a,
            autosrc: t,
            autotext: e,
            isauto: o
        });
    },
    swiperChange: function (t) {
        var e = this;
        this.current = t.detail.current;
        var o = this.data.pagelength;
        this.setData({
            current: this.current
        }), this.innerAudioContext.stop(), setTimeout(function () {
            if (e.current < o) {
                var t = e.data.pagelist[e.current].pageaudio;
                e.innerAudioContext.src = t, e.innerAudioContext.play();
            }
        }, 1e3);
        var a = this.data.pagelist;
        if (this.current < o) {
            var n = a[this.current].pagetext,
                i = n.length;
            this.setData({
                current_text: n,
                current_text_length: i,
                diplayend: !1,
                currentPage: this.current + 1
            });
        }
    },
    audioController: function () {
        var t = this.data.flagOriginalSound;
        this.data.pagebtnsrc;
        t ? this.innerAudioContext.pause() : (this.innerAudioContext.startTime = 0, this.innerAudioContext.play());
    },
    audioAction: function (t) {
        var e = this,
            page = this,
            o = this.data.pagebtnsrc,
            a = this.data.flagOriginalSound;
        this.innerAudioContext.stop(), this.innerAudioContext.src = t, this.innerAudioContext.autoplay = !0,
            this.innerAudioContext.obeyMuteSwitch = !1, this.innerAudioContext.onPlay(function () {
                e.setData({
                        autoplay: !1
                    }), o = "/static/receiver-cyan.gif", a = !0,
                    e.setData({
                        flagOriginalSound: a,
                        pagebtnsrc: o
                    });
            }), this.innerAudioContext.onEnded(function () {
                var t = e.data.autoplay,
                    n = e.data.isauto,
                    i = e.data.diplayend,
                    s = e.data.pagelength;
                e.data.bookid;
                o = "/static/receiver-4.png", a = !1, t = !(!n || i),
                    e.setData({
                        autoplay: t,
                        flagOriginalSound: a,
                        pagebtnsrc: o
                    }), setTimeout(function () {
                        if (e.data.currentPage == s) {
                            var t = e.data.lessonno,
                                o = e.data.classtype,
                                a = e.data.classlevel,
                                n = e.data.lessontype,
                                i = e.data.bookid,
                                r = e.data.userid,
                                d = e.data.lock,
                                c = e.data.lessonid,
                                l = e.data.version,
                                u = app.globalData.token,
                                p = app.globalData.token,
                                f = wx.getStorageSync("partList") || [],
                                m = f[d + 1],
                                v = m && 7 == m.type,
                                h = e.data.addPrereviewLockAPI;
                            app.request({
                                url: h,
                                data: {
                                    token: u,
                                    lessonno: t,
                                    classtype: o,
                                    lessonid: c,
                                    level: a,
                                    type: n,
                                    lock: v ? f.length : d + 1,
                                    count_lock: f.length
                                },
                                    success: function (res) {
                                    console.log("过关记录保存完毕，可以进行下一关。"), v ? page.checkCheckpointFinished(t, o, a, n, c, d) : wx.redirectTo({
                                        url: "/package/pages/prereviewexamend/prereviewexamend?bookid=" + i + "&userid=" + r + "&lock=" + d + "&index=" + d + "&lessontype=" + n + "&lessonno=" + t + "&classlevel=" + a + "&lessonid=" + c + "&classtype=" + o + "&version=" + l + "&curpart=listenbook"
                                    });
                                }
                            }), e.setData({
                                autoplay: !1
                            });
                        }
                    });
            }, 1e3), this.innerAudioContext.onPause(function () {
                o = "/static/receiver-4.png", a = !1, e.setData({
                    flagOriginalSound: a,
                    pagebtnsrc: o
                });
            }), this.innerAudioContext.onStop(function () {
                e.setData({
                    autoplay: !1
                }), o = "/static/receiver-4.png", a = !1, e.setData({
                    flagOriginalSound: a,
                    pagebtnsrc: o
                });
            }), this.innerAudioContext.onWaiting(function () {}), this.innerAudioContext.onError(function () {});
    },
    checkCheckpointFinished: function (lessonno, classtype, classlevel, lessontype, lessonid, index) {
        app.request({
            url: this.data.getPartListAPI,
            method: "POST",
            data: {
                lessonno: lessonno,
                classtype: classtype,
                classlevel: classlevel,
                lessontype: lessontype,
                lessonid: lessonid
            },
            header: { "content-type": "application/x-www-form-urlencoded" },
            success: function (res) {
                var lessoninfo = Object.assign({}, wx.getStorageSync("lessoninfo") || {}, res.data || {});
                wx.setStorageSync("lessoninfo", lessoninfo);
                app.setLessonState(app.getLessonKey(lessoninfo), {
                    lessonid: lessonid,
                    ycompnum: res.data && res.data.ycompnum,
                    compnum: res.data && res.data.compnum,
                    complete: res.data && res.data.complete,
                    resetcomplete: res.data && res.data.resetcomplete,
                    starCount: Number(res.data && res.data.ycompnum) > 0 && Number(res.data && res.data.compnum) > 0 ? 3 : (Number(res.data && res.data.ycompnum) > 0 || Number(res.data && res.data.compnum) > 0 ? 2 : 0)
                });
                wx.showToast({
                    title: "本关已完成",
                    icon: "success"
                });
                setTimeout(function () {
                    wx.redirectTo({
                        url: (Number(lessontype) === 2 && app.isCourseComplete(res.data) ? "/package/pages/prereviewend/prereviewend" : "/package/pages/prereviewexamend/prereviewexamend") + "?lessonno=" + lessonno + "&lessontype=" + lessontype + "&lessonid=" + lessonid + "&index=" + (index === undefined ? "" : index)
                    });
                }, 500);
            },
            fail: function () {
                wx.showToast({ title: "完成状态已保存", icon: "none" });
                setTimeout(function () {
                    wx.redirectTo({
                        url: "/package/pages/prereviewexamend/prereviewexamend?lessonno=" + lessonno + "&lessontype=" + lessontype + "&lessonid=" + lessonid + "&index=" + (index === undefined ? "" : index)
                    });
                }, 500);
            }
        });
    },
    HintAction: function (t) {
        var e = this;
        this.hintinnerAudioContext = wx.createInnerAudioContext(), this.hintinnerAudioContext.stop(),
            this.hintinnerAudioContext.src = t, this.hintinnerAudioContext.autoplay = !0, this.hintinnerAudioContext.obeyMuteSwitch = !1,
            this.setData({
                hintSound: !0
            }), this.hintinnerAudioContext.onPlay(function () {}), this.hintinnerAudioContext.onEnded(function () {
                e.setData({
                    isgolds: !1
                });
            }), this.hintinnerAudioContext.onPause(function () {
                e.setData({
                    isgolds: !1
                });
            }), this.hintinnerAudioContext.onStop(function () {
                e.setData({
                    isgolds: !1
                });
            }), this.hintinnerAudioContext.onWaiting(function () {}), this.hintinnerAudioContext.onError(function (t) {});
    },
    collection: function () {
        var t = this,
            e = this.data.bookid,
            o = this.data.userid;
        o || wx.navigateTo({

        });
        var a = this.data.collectionisadd;
        a ? app.request({
            url: "https://www.compass-kids.com/Vbook/Book/collectionAction",
            data: {
                bookid: e,
                token: o,
                collectionisadd: a
            },
            header: {
                "Content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (e) {
                if (200 == e.statusCode) {
                    wx.showToast({
                        title: "取消收藏",
                        icon: "none",
                        duration: 1500
                    }), t.setData({
                        collectionsrc: "/static/end-collection.png",
                        collectionisadd: !1
                    });
                } else wx.showToast({
                    title: e.data.error,
                    icon: "none",
                    duration: 1500
                });
            }
        }) : app.request({
            url: "https://www.compass-kids.com/Vbook/Book/collectionAction",
            data: {
                bookid: e,
                token: o,
                collectionisadd: a
            },
            header: {
                "Content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (e) {
                if (200 == e.statusCode) {
                    wx.showToast({
                        title: "收藏成功",
                        icon: "success",
                        duration: 1500
                    }), t.setData({
                        collectionsrc: "/static/end-collection-activity.png",
                        collectionisadd: !0
                    });
                } else wx.showToast({
                    title: e.data.error,
                    icon: "none",
                    duration: 1500
                });
            }
        });
    },
    jumprecord: function () {
        var t = this.data.bookid;
        1 != this.data.srctype ? wx.navigateTo({
            url: "../recordbook/recordbook?bookid=" + t + "&srctype=0"
        }) : app.request({
            url: "https://www.compass-kids.com/Vbook/Book/getSrcBookAction",
            data: {
                bookid: t
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (t) {
                200 == t.statusCode ? wx.navigateTo({
                    url: "../recordbook/recordbook?bookid=" + t.data.bookid + "&srctype=0"
                }) : wx.showToast({
                    title: "录音源绘本已被删除！",
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    closepopup: function () {
        this.setData({
            isgolds: !1,
            ispunch: !1
        });
    },
    punch: function () {
        this.setData({
            ispunch: !0
        });
    },
    followTeacher: function () {
        wx.switchTab({
            url: "/pages/course/tykcourse/tykcourse"
        });
    },
    thumbsup: function (t) {
        var e = this;
        app.request({
            url: "https://www.compass-kids.com/Vbook/Book/addOpusLikesAction",
            data: {
                id: this.data.bookid,
                token: "",
                isadd: this.data.isadd
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (t) {
                if (200 == t.statusCode) {
                    var o = !e.data.upstyle,
                        a = !e.data.upstyle;
                    e.setData({
                        upstyle: o,
                        isadd: a
                    }), 1 == a && wx.showToast({
                        title: "谢谢您的赞美！",
                        icon: "none",
                        duration: 2e3
                    });
                } else 404 == t.statusCode && wx.showToast({
                    title: t.data.error,
                    icon: "none",
                    duration: 2e3
                });
            }
        }), this.setData({
            animationData: this.animation.export()
        });
    },
    Savephoto: function () {
        var t = this.data.userid,
            e = this.data.bookid,
            o = this.data.opusid,
            a = this.data.srctype;
        wx.showLoading({
            title: "图片保存中"
        }), app.request({
            url: "https://www.compass-kids.com/Vbook/Savephoto/index",
            data: {
                token: t,
                bookid: e,
                opusid: o,
                srctype: a,
                photoType: 1
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (t) {
                console.log(t.data);
                var e = t.data.path,
                    o = Date.parse(new Date());
                e = e + "?v=" + o, wx.downloadFile({
                    url: e,
                    success: function (t) {
                        wx.saveImageToPhotosAlbum({
                            filePath: t.tempFilePath,
                            success: function (t) {
                                wx.hideLoading(), wx.previewImage({
                                    current: e,
                                    urls: [e]
                                }), wx.showToast({
                                    title: "保存成功，快分享到朋友圈吧",
                                    icon: "none",
                                    duration: 2e3
                                });
                            }
                        });
                    }
                });
            }
        });
    },
    photoHide: function () {
        this.setData({
            isphotoShow: !1
        });
    },
    returnBook: function () {
        this.data.bookid;
        wx.navigateBack({
            // delta: 1
        });
    },
    swiperMove: function () {}
});
