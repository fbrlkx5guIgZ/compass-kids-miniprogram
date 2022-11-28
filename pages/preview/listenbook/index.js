var t = require("../../../utils/weDownloadFile.js");

Page({
    data: {
        addPrereviewLockAPI: "/Vapp/Prereview/addPrereviewLock",
        indicatorDots: false,
        autoplay: false,
        interval: 1500,
        duration: 1e3,
        diplayend: false,
        isauto: true,
        autosrc: "/static/auto.png",
        autotext: "自动",
        pagebtnsrc: "/huiben/material/receiver-4.png",
        pagebtntext: "原声",
        flagOriginalSound: true,
        AlreadyObtained: false,
        AlreadyObtainedShare: false,
        swiperHeight: 300,
        pageShowHeight: 300,
        pagelist: {},
        isgolds: false,
        ispunch: false,
        upstyle: false,
        isadd: false,
        isphotoShow: false,
        downloadFileArr: [],
        downloadProgress: 0,
        isdownload: false
    },
    imageLoad: function(t) {
        var e = this.data.proportion, o = wx.getSystemInfoSync(), a = (o.windowWidth, o.windowHeight), n = t.detail.width;
        n < (d = t.detail.height) && (n *= 1 - (1.608 - e), d *= 1 - (1.608 - e));
        var i = n / d, s = o.windowWidth / 750, r = this.data.pagelist[0].pagetext;
        n > 500 * s && (n = r.length > 170 ? 400 * s : 500 * s);
        var d = n / i, c = this.data.pageShowHeight, l = (c = (a - 270 * s) / s, (a - 280 * s) / s), u = (l * s - d - 25) / s;
        l < 500 * s && r.length < 80 && (c = 500 * s), u < 100 && (u = (l * s - (d = (n = 460 * s) / i) - 25) / s), 
        this.setData({
            swiperHeight: l,
            pximgwidth: n,
            pximgheight: d,
            pageShowHeight: c,
            textHeight: u
        });
    },
    onLoad: function(e) {
        var o = this, a = e.bookid, n = e.srctype, i = e.islesson, s = e.lessonno, r = e.classtype, d = e.classlevel, c = e.lessontype, l = e.lessonid, u = e.version, p = parseInt(e.index), h = wx.getStorageSync("nksession").nkuserid;
        if (h) {
            o.setData({
                bookid: a,
                userid: h,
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
            wx.getStorageSync("nksession").nksessionid;
            app.request({
                url: "/Vapp/Book/getBookSource",
                data: {
                    bookid: a
                },
                header: {
                    "content-type": "application/json",
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                method: "POST",
                success: function(e) {
                    if (console.log(e.data), "200" == e.data.code) {
                        for (var a = e.data.data.source, n = a.length, i = e.data.data.user_img, s = a[0].pagetext, r = s.length, d = (e.data.data.collection, 
                        e.data.data.book_info), c = [], l = 0; l < a.length; l++) c.push(a[l].pageaudio), 
                        c.push(a[l].pageimg);
                        t.weDownloadFile(c, d.id, function() {
                            o.setData({
                                isdownload: true
                            });
                        }, function() {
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
                                        n.rmdirSync("".concat(wx.env.USER_DATA_PATH, "/book"), true);
                                    } catch (t) {
                                        console.log(t);
                                    }
                                }
                                setTimeout(function() {
                                    o.setData({
                                        downloadFinish: true,
                                        isdownload: false,
                                        pagelist: a
                                    }, function() {
                                        var t = a[0].pageaudio;
                                        o.innerAudioContext = wx.createInnerAudioContext(), o.audioAction(t);
                                    });
                                }, 1e3);
                            }
                        }, function() {
                            for (var t = 0; t < a.length; t++) a[t].pageimgOriginal = a[t].pageimg, a[t].pageaudio = wx.env.USER_DATA_PATH + "/book/book" + d.id + "_" + (2 * t + 1) + ".mp3", 
                            a[t].pageimg = wx.env.USER_DATA_PATH + "/book/book" + d.id + "_" + (2 * t + 2) + ".jpg";
                            console.log(a), o.setData({
                                downloadFinish: true,
                                pagelist: a
                            }, function() {
                                var t = a[0].pageaudio;
                                o.innerAudioContext = wx.createInnerAudioContext(), o.audioAction(t);
                            });
                        }, function() {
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
                                    n.rmdirSync("".concat(wx.env.USER_DATA_PATH, "/book"), true);
                                } catch (t) {
                                    console.log(t);
                                }
                                setTimeout(function() {
                                    o.setData({
                                        downloadFinish: true,
                                        isdownload: false,
                                        pagelist: a
                                    }, function() {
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
            url: "/pages/home/login"
        });
    },
    onReady: function() {
        var t = this;
        wx.getSystemInfo({
            success: function(e) {
                var o = e.windowWidth, a = e.windowHeight;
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
            success: function(t) {
                200 === t.statusCode ? (console.log(new Date().getTime()), console.log(t.filePath)) : console.log(t.error);
            },
            fail: function(t) {
                console.log(t.error);
            }
        });
    },
    onShow: function() {
        var t = this, e = this.data.bookid, o = wx.getStorageSync("zread_userid");
        app.request({
            url: "/Vapp/Book/isCollection",
            data: {
                bookid: e,
                userid: o
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(e) {
                "200" == e.data.code ? t.setData({
                    collectionsrc: "/static/end-collection-activity.png",
                    collectionisadd: true
                }) : "404" == e.data.code && t.setData({
                    collectionsrc: "/static/end-collection.png",
                    collectionisadd: false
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
        }), setTimeout(function() {
            a.scale(1, 1).step(), this.setData({
                animationData: a.export()
            });
        }.bind(this), 1e3);
    },
    onHide: function() {
        this.innerAudioContext.stop();
    },
    onUnload: function() {
        wx.getFileSystemManager();
        this.innerAudioContext.destroy();
    },
    autoToManual: function() {
        var t = this.data.autosrc, e = this.data.autotext, o = this.data.isauto, a = this.data.autoplay;
        o ? (t = "/static/manual.png", e = "手动") : (a = true, t = "/static/auto.png", 
        e = "自动"), o = !o, this.setData({
            autoplay: a,
            autosrc: t,
            autotext: e,
            isauto: o
        });
    },
    swiperChange: function(t) {
        var e = this;
        this.current = t.detail.current;
        var o = this.data.pagelength;
        this.setData({
            current: this.current
        }), this.innerAudioContext.stop(), setTimeout(function() {
            if (e.current < o) {
                var t = e.data.pagelist[e.current].pageaudio;
                e.innerAudioContext.src = t, e.innerAudioContext.play();
            }
        }, 1e3);
        var a = this.data.pagelist;
        if (this.current < o) {
            var n = a[this.current].pagetext, i = n.length;
            this.setData({
                current_text: n,
                current_text_length: i,
                diplayend: false,
                currentPage: this.current + 1
            });
        }
    },
    audioController: function() {
        var t = this.data.flagOriginalSound;
        this.data.pagebtnsrc;
        t ? this.innerAudioContext.pause() : (this.innerAudioContext.startTime = 0, this.innerAudioContext.play());
    },
    audioAction: function(t) {
        var e = this, o = this.data.pagebtnsrc, a = this.data.flagOriginalSound;
        this.innerAudioContext.stop(), this.innerAudioContext.src = t, this.innerAudioContext.autoplay = true, 
        this.innerAudioContext.obeyMuteSwitch = false, this.innerAudioContext.onPlay(function() {
            e.setData({
                autoplay: false
            }), o = "/huiben/material/receiver-cyan.gif?v=2.0", a = true, 
            e.setData({
                flagOriginalSound: a,
                pagebtnsrc: o
            });
        }), this.innerAudioContext.onEnded(function() {
            var t = e.data.autoplay, n = e.data.isauto, i = e.data.diplayend, s = e.data.pagelength;
            e.data.bookid;
            o = "/huiben/material/receiver-4.png", a = false, t = !(!n || i), 
            e.setData({
                autoplay: t,
                flagOriginalSound: a,
                pagebtnsrc: o
            }), setTimeout(function() {
                if (e.data.currentPage == s) {
                    var t = e.data.lessonno, o = e.data.classtype, a = e.data.classlevel, n = e.data.lessontype, i = e.data.bookid, r = e.data.userid, d = e.data.lock, c = e.data.lessonid, l = e.data.version, u = wx.getStorageSync("nksession").nkuserid, p = wx.getStorageSync("nksession").nksessionid, h = e.data.addPrereviewLockAPI;
                    app.request({
                        url: h,
                        data: {
                            userid: u,
                            lessonno: t,
                            classtype: o,
                            lessonid: c,
                            level: a,
                            type: n,
                            lock: d + 1
                        },
                        success: function(e) {
                            console.log("过关记录保存完毕，可以进行下一关。"), 7 == (wx.getStorageSync("partList") || [])[d + 1].type ? wx.redirectTo({
                                url: "/pages/prereview/pages/prereviewend/prereviewend?lessonno=" + t + "&classtype=" + o + "&classlevel=" + a + "&lessontype=" + n + "&sessionid=" + p + "&lessonid=" + c + "&pflg=0&version=" + l
                            }) : wx.redirectTo({
                                url: "/pages/prereview/pages/prereviewexamend/prereviewexamend?bookid=" + i + "&userid=" + r + "&lock=" + d + "&lessontype=" + n + "&lessonno=" + t + "&classlevel=" + a + "&lessonid=" + c + "&classtype=" + o + "&version=" + l + "&curpart=listenbook"
                            });
                        }
                    }), e.setData({
                        autoplay: false
                    });
                }
            });
        }, 1e3), this.innerAudioContext.onPause(function() {
            o = "/huiben/material/receiver-4.png", a = false, e.setData({
                flagOriginalSound: a,
                pagebtnsrc: o
            });
        }), this.innerAudioContext.onStop(function() {
            e.setData({
                autoplay: false
            }), o = "/huiben/material/receiver-4.png", a = false, e.setData({
                flagOriginalSound: a,
                pagebtnsrc: o
            });
        }), this.innerAudioContext.onWaiting(function() {}), this.innerAudioContext.onError(function() {});
    },
    HintAction: function(t) {
        var e = this;
        this.hintinnerAudioContext = wx.createInnerAudioContext(), this.hintinnerAudioContext.stop(), 
        this.hintinnerAudioContext.src = t, this.hintinnerAudioContext.autoplay = true, this.hintinnerAudioContext.obeyMuteSwitch = false, 
        this.setData({
            hintSound: true
        }), this.hintinnerAudioContext.onPlay(function() {}), this.hintinnerAudioContext.onEnded(function() {
            e.setData({
                isgolds: false
            });
        }), this.hintinnerAudioContext.onPause(function() {
            e.setData({
                isgolds: false
            });
        }), this.hintinnerAudioContext.onStop(function() {
            e.setData({
                isgolds: false
            });
        }), this.hintinnerAudioContext.onWaiting(function() {}), this.hintinnerAudioContext.onError(function(t) {});
    },
    collection: function() {
        var t = this, e = this.data.bookid, o = this.data.userid;
        o || wx.navigateTo({
            url: "/pages/login/login?frompage=index-listenbook"
        });
        var a = this.data.collectionisadd;
        a ? app.request({
            url: "/book/Book/collectionAction",
            data: {
                bookid: e,
                userid: o,
                collectionisadd: a
            },
            header: {
                "Content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(e) {
                if ("200" == e.data.code) {
                    wx.showToast({
                        title: "取消收藏",
                        icon: "none",
                        duration: 1500
                    }), t.setData({
                        collectionsrc: "/static/end-collection.png",
                        collectionisadd: false
                    });
                } else wx.showToast({
                    title: e.data.error,
                    icon: "none",
                    duration: 1500
                });
            }
        }) : app.request({
            url: "/book/Book/collectionAction",
            data: {
                bookid: e,
                userid: o,
                collectionisadd: a
            },
            header: {
                "Content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(e) {
                if ("200" == e.data.code) {
                    wx.showToast({
                        title: "收藏成功",
                        icon: "success",
                        duration: 1500
                    }), t.setData({
                        collectionsrc: "/static/end-collection-activity.png",
                        collectionisadd: true
                    });
                } else wx.showToast({
                    title: e.data.error,
                    icon: "none",
                    duration: 1500
                });
            }
        });
    },
    jumprecord: function() {
        var t = this.data.bookid;
        1 != this.data.srctype ? wx.navigateTo({
            url: "../recordbook/recordbook?bookid=" + t + "&srctype=0"
        }) : app.request({
            url: "/book/Book/getSrcBookAction",
            data: {
                bookid: t
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(t) {
                "200" == t.data.code ? wx.navigateTo({
                    url: "../recordbook/recordbook?bookid=" + t.data.bookid + "&srctype=0"
                }) : wx.showToast({
                    title: "录音源绘本已被删除！",
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    closepopup: function() {
        this.setData({
            isgolds: false,
            ispunch: false
        });
    },
    punch: function() {
        this.setData({
            ispunch: true
        });
    },
    followTeacher: function() {
        wx.switchTab({
            url: "/pages/course/tykcourse/tykcourse"
        });
    },
    thumbsup: function(t) {
        var e = this;
        app.request({
            url: "/book/Book/addOpusLikesAction",
            data: {
                id: this.data.bookid,
                userid: "",
                isadd: this.data.isadd
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function(t) {
                if ("200" == t.data.code) {
                    var o = !e.data.upstyle, a = !e.data.upstyle;
                    e.setData({
                        upstyle: o,
                        isadd: a
                    }), 1 == a && wx.showToast({
                        title: "谢谢您的赞美！",
                        icon: "none",
                        duration: 2e3
                    });
                } else "404" == t.data.code && wx.showToast({
                    title: t.data.error,
                    icon: "none",
                    duration: 2e3
                });
            }
        }), this.setData({
            animationData: this.animation.export()
        });
    },
    Savephoto: function() {
        var t = this.data.userid, e = this.data.bookid, o = this.data.opusid, a = this.data.srctype;
        wx.showLoading({
            title: "图片保存中"
        }), app.request({
            url: "/book/Savephoto/index",
            data: {
                userid: t,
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
            success: function(t) {
                console.log(t.data);
                var e = t.data.path, o = Date.parse(new Date());
                e = e + "?v=" + o, wx.downloadFile({
                    url: e,
                    success: function(t) {
                        wx.saveImageToPhotosAlbum({
                            filePath: t.tempFilePath,
                            success: function(t) {
                                wx.hideLoading(), wx.previewImage({
                                    current: e,
                                    urls: [ e ]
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
    photoHide: function() {
        this.setData({
            isphotoShow: false
        });
    },
    returnBook: function() {
        this.data.bookid;
        wx.navigateBack({
            delta: 1
        });
    },
    swiperMove: function() {}
});






