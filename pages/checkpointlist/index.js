// var e = require("../../../@babel/runtime/helpers/defineProperty");
const app = getApp()

Page({
    data: {
        getEndLessonAPI: "/Vapp/Lesson/getEndLesson",
        getPartListAPI: "/Vapp/Prereview/getPrereviewResource",
        addPrereviewLockAPI: "/Vapp/Prereview/addPrereviewLock",
        resetLockAPI: "/Vapp/Prereview/resetLock",
        preIsFinishedAPI: "/Vapp/Prereview/preIsFinished",
        gotoClassApi: "/Vapp/Lesson/getReplayLessonUrl",
        getReplayApi: "/Vapp/Lesson/getReplayLessonUrl",

        sign: 1,
        videoCurrent: 0,
        typeicon: [["/static/checkpoint-video3.png", "/static/checkpoint-video3-no.png"], ["/static/checkpoint-cha.png", "/static/checkpoint-cha-no.png"], ["/static/checkpoint-listen.png", "/static/checkpoint-listen-no.png"], ["/static/checkpoint-record.png", "/static/checkpoint-record-no.png"], ["/static/checkpoint-task.png", "/static/checkpoint-task-no.png"], ["/static/checkpoint-speak.png", "/static/checkpoint-speak-no.png"], ["/static/checkpoint-report.png", "/static/checkpoint-report-no.png"]],
        optionselectorIndex: false,
        replayShow: true,
        showPage: false,
        ycompnum: 0,
        compnum: 0,
        yxresetflg: 0,
        fxresetflg: 0,

        course: {
            "lessonid": 280712, "classlevel": 2, "lessonno": 28, "lessonname": "L2-28-My Clothes-4", "cclassid": 22768783, "tstatus": 0, "classid": 33355, "clessonid": 64015777, "starttime": 1568376000, "endtime": 1568377800, "teacherid": 2861, "version": 1, "svrtype": 1, "classtype": 2, "classgroupid": 1143, "lessonday": "09-13", "lessontime": "20:00", "lessonweek": "周五", "classtype_org": null, "resetcomplete": 1, "total": null, "compnum": 1, "complete": 1, "precomplete": 1, "ycompnum": 1, "displayidx": 1, "teacher": null, "lessoncover": "/huiben/lesson/L2/My%20Clothes-4-B/cover.jpg", "childLesson": null, "examLesson": null
        },
        lessoninfo: null
    },
    onLoad() {
        const eventChannel = this.getOpenerEventChannel()
        if (eventChannel && eventChannel.on) {
            eventChannel.on('coursePassOn', course => {
                this.setData({
                    course
                })
            })
        }
    },
    onShow() {
        const dataset = []
        const currentTarget = []
        const tabBarList = []
        dataset.type = this.data.course.displayidx
        currentTarget.dataset = dataset
        tabBarList.currentTarget = currentTarget
        // debugger
        app.request({
            url: app.url(this.data.getEndLessonAPI),
            data: {
                lessonid: this.data.course.lessonid,
                token: app.globalData.token
            },
            success: (res) => {
                if (200 == res.data.status) {
                    // debugger
                    this.setData({
                        lessoninfo: res.data.datalist[0],
                        tabBarList: res.data.tabBarList2
                    }, () => {
                        this.setData({
                            'lessoninfo.lessoncover': app.url(this.data.lessoninfo.lessoncover)
                        })
                        // debugger
                    })
                    wx.setStorageSync("lessoninfo", this.data.lessoninfo);
                }
            }
        });
        this.optionselectorChange(tabBarList);
    },
    optionselectorChange(tabBarList) {
        var t = tabBarList.currentTarget.dataset.type, s = this.data.classtype, a = this.data.classlevel, o = this.data.lessonno, n = t, i = this.data.starttime, r = this.data.classid, d = this.data.lessonid
        const l = wx.getStorageSync("nksession").nkuserid
        const c = this.data.getPartListAPI
        const u = wx.getStorageSync("zread_userid")
        const p = this.data.addPrereviewLockAPI
        const w = (this.data.precomplete, this.data.isprelesson, i = this.data.starttime, Date.parse(new Date()), this.data.ycompnum)
        const h = this.data.yxresetflg;
        this.data.pflg;
        // debugger
        if (n >= 2 && w > 0 && h < 1) wx.showToast({
            icon: "none",
            title: "先完成基础关打卡后再来做提升关吧",
            duration: 3e3
        }); else {
            var g = this;
            app.request({
                url: app.url(this.data.getPartListAPI),
                method: "POST",
                data: {
                    classtype: this.data.course.classtype,
                    classlevel: this.data.course.classlevel,
                    lessonno: this.data.course.lessonno,
                    lessontype: tabBarList.currentTarget.dataset.type,
                    starttime: this.data.course.starttime,
                    classid: this.data.course.classid,
                    lessonid: this.data.course.lessonid,
                    book_userid: u
                },
                header: {
                    "content-type": "application/x-www-form-urlencoded"
                },
                success: (res) => {
                    debugger
                    if (200 == res.data.code) {
                        const i = res.data.data.count;
                        tabBarList.currentTarget.dataset.type < 3 && g.addPrereviewLock(d, o, s, a, n, 0, i, p);
                        var r = res.data.data.replayShow;
                        wx.removeStorageSync("partList"), wx.setStorageSync("partList", res.data.data.partList),
                            g.setData({
                                partList: res.data.data.partList,
                                count: res.data.data.count,
                                lock: res.data.data.lock,
                                nowindex: res.data.data.index,
                                pflg: res.data.data.pflg,
                                tflg: res.data.data.tflg,
                                ctime: res.data.data.ctime,
                                optionselectorIndex: t,
                                lessontype: n,
                                ishwurl: res.data.data.ishwurl,
                                displayidx: t,
                                replayShow: res.data.data.replayShow,
                                ycompnum: res.data.data.ycompnum,
                                compnum: res.data.data.compnum,
                                yxresetflg: res.data.data.yxresetflg,
                                fxresetflg: res.data.data.fxresetflg
                            });
                    } else wx.showToast({
                        title: "课节暂无该环节",
                        icon: "none",
                        duration: 2e3
                    });
                }
            });
        }
    },
    addPrereviewLock(e, t, s, a, o, n, i, r) {
        var d = wx.getStorageSync("nksession").nkuserid;
        app.request({
            url: r,
            data: {
                userid: d,
                lessonno: t,
                classtype: s,
                level: a,
                type: o,
                lessonid: e,
                lock: n,
                count_lock: i
            },
            success: function (e) {
                200 != e.data.code && wx.showToast({
                    title: "关卡写入失败，请重试",
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    scroll: function (e) {
        var t = this.data.count, s = e.detail.scrollLeft, a = (e.detail.scrollWidth - 25 * (t - 1)) / t, o = Math.round(s / a) + 1;
        this.setData({
            sign: o
        });
    },
    goAnwser: function (e) {
        var t = wx.getStorageSync("nksession").nksessionid, s = true, a = e.currentTarget.dataset.id, o = this.data.lessontype, n = this.data.classtype, i = this.data.classlevel, r = this.data.lessonno, d = this.data.lessonid, l = this.data.version, c = this.data.lock, u = this.data.pflg, p = this.data.starttime;
        if (0 == c[a]) {
            if (1 == e.currentTarget.dataset.type || null == e.currentTarget.dataset.type || 36 == e.currentTarget.dataset.parttype) if (e.currentTarget.dataset.isnew) {
                var w = e.currentTarget.dataset.url, h = e.currentTarget.dataset.isfull, g = e.currentTarget.dataset.iscanprogress, v = e.currentTarget.dataset.title;
                0 == c[a + 1] && (g = true);
                var x = "/pages/prereview/pages/prerevideo/prerevideo?index=" + a + "&lessontype=" + o + "&lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&videourl=" + w + "&lessonid=" + d + "&isfull=" + h + "&version=" + l + "&title=" + v + "&iscanprogress=" + g;
            } else x = "/pages/prereview/pages/prerepage/prerepage?index=" + a + "&lessontype=" + o + "&lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&lessonid=" + d + "&version=" + l + "&videourl=" + (w = e.currentTarget.dataset.url); else if (2 == e.currentTarget.dataset.type) {
                var f = e.currentTarget.dataset.partid;
                x = "/pages/prereview/pages/prereviewexam/prereviewexam?index=" + a + "&lessontype=" + o + "&lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&lessonid=" + d + "&exam_id=" + e.currentTarget.dataset.examid + "&version=" + l + "&part_id=" + f;
            } else if (3 == e.currentTarget.dataset.type) {
                var y = e.currentTarget.dataset.bookid, m = e.currentTarget.dataset.srctype, T = (x = "/pages/prereview/pages/listenbook/listenbook?index=" + a + "&lessontype=" + o + "&lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&islesson=" + e.currentTarget.dataset.islesson + "&lessonid=" + d + "&srctype=" + m + "&bookid=" + y + "&version=" + l,
                    wx.getStorageSync("zread_userid"));
                app.request({
                    url: "/book/Book/addReadingAction",
                    data: {
                        bookid: y,
                        userid: T
                    },
                    header: {
                        "Content-type": "application/json",
                        "Content-Type": "application/x-www-form-urlencoded"
                    },
                    method: "POST",
                    success: function (e) {
                        "200" != e.data.code && "201" != e.data.code && (console.log(e), s = false, wx.showToast({
                            title: "请稍后再试。",
                            icon: "none",
                            duration: 1500
                        }));
                    }
                });
            } else if (4 == e.currentTarget.dataset.type) x = "/pages/prereview/pages/recordbook/recordbook?index=" + a + "&lessontype=" + o + "&lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&lessonid=" + d + "&version=" + l + "&bookid=" + (y = e.currentTarget.dataset.bookid); else if (5 == e.currentTarget.dataset.type) x = "/pages/prereview/pages/lessontask/lessontask?index=" + a + "&lessontype=" + o + "&lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&lessonid=" + d + "&taskid=" + e.currentTarget.dataset.taskid + "&pflg=" + u + "&bookid=" + (y = e.currentTarget.dataset.bookid) + "&title=" + (v = e.currentTarget.dataset.title) + "&starttime=" + p + "&ishwurl=" + this.data.ishwurl + "&version=" + l; else if (6 == e.currentTarget.dataset.type) x = "/pages/prereview/pages/talkbook/talkbook?index=" + a + "&lessontype=" + o + "&lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&lessonid=" + d + "&version=" + l + "&bookid=" + (y = e.currentTarget.dataset.bookid); else if (7 == e.currentTarget.dataset.type) x = "/pages/prereview/pages/prereviewend/prereviewend?lessonno=" + r + "&classtype=" + n + "&classlevel=" + i + "&lessontype=" + o + "&starttime=" + p + "&lessonid=" + d + "&sessionid=" + t + "&version=" + l + "&pflg=" + u;
            s && wx.navigateTo({
                url: x
            });
        } else wx.showToast({
            icon: "none",
            title: "完成前面环节才能进行本环节哦"
        });
    },
    makeimage: function (e) {
        var t = this, s = wx.getStorageSync("zread_userid"), a = e.currentTarget.dataset.examid, o = e.currentTarget.dataset.type, n = e.currentTarget.dataset.bookid;
        if (2 == o) wx.showLoading({
            title: "图片保存中"
        }), app.request({
            url: "/book/Challenge/getSumCardPhoto",
            data: {
                userid: s,
                examid: a
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (e) {
                console.log(e.data);
                var s = e.data.path + "?v=1.0";
                t.generatePhoto(s);
            }
        }); else if (4 == o) {
            wx.showLoading({
                title: "保存到相册中…"
            });
            app.request({
                url: "/book/Savephoto/getRecordPhoto",
                data: {
                    opusid: "",
                    bookid: n,
                    userid: s
                },
                header: {
                    "content-type": "application/json",
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                method: "POST",
                success: function (e) {
                    if ("200" == e.data.code) {
                        var t = e.data.data.path, s = Date.parse(new Date());
                        t = t + "?v=" + s, wx.downloadFile({
                            url: t,
                            success: function (e) {
                                wx.saveImageToPhotosAlbum({
                                    filePath: e.tempFilePath,
                                    success: function (e) {
                                        wx.hideLoading(), setTimeout(function () {
                                            wx.previewImage({
                                                current: t,
                                                urls: [t]
                                            });
                                        }, 1500), wx.showToast({
                                            title: "已保存到手机相册，\n快分享到朋友圈吧。",
                                            icon: "none",
                                            duration: 2e3
                                        });
                                    }
                                });
                            }
                        });
                    } else wx.showToast({
                        title: e.data.message,
                        icon: "none",
                        duration: 2e3
                    });
                }
            });
        }
    },
    savePhoto: function () {
        wx.showLoading({
            title: "保存到相册中…"
        });
        app.request({
            url: "/book/Savephoto/getRecordPhoto",
            data: {
                opusid: "",
                days: days,
                score: score
            },
            header: {
                "content-type": "application/json",
                "Content-Type": "application/x-www-form-urlencoded"
            },
            method: "POST",
            success: function (e) {
                if ("200" == e.data.code) {
                    var t = e.data.data.path, s = Date.parse(new Date());
                    t = t + "?v=" + s, wx.downloadFile({
                        url: t,
                        success: function (e) {
                            wx.saveImageToPhotosAlbum({
                                filePath: e.tempFilePath,
                                success: function (e) {
                                    wx.hideLoading(), setTimeout(function () {
                                        wx.previewImage({
                                            current: t,
                                            urls: [t]
                                        });
                                    }, 1500), wx.showToast({
                                        title: "已保存到手机相册，\n快分享到朋友圈吧。",
                                        icon: "none",
                                        duration: 2e3
                                    });
                                }
                            });
                        }
                    });
                } else wx.showToast({
                    title: e.data.message,
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    generatePhoto: function (e) {
        wx.downloadFile({
            url: e,
            success: function (t) {
                wx.saveImageToPhotosAlbum({
                    filePath: t.tempFilePath,
                    success: function (t) {
                        wx.hideLoading(), setTimeout(function () {
                            wx.previewImage({
                                current: e,
                                urls: [e]
                            });
                        }, 1500), wx.showToast({
                            title: "保存成功，快分享到朋友圈吧",
                            icon: "none",
                            duration: 2e3
                        });
                    }
                });
            }
        });
    },

    videoend: function () {
        var e = this.data.lessontype, t = this.data.lessonno, s = this.data.classtype, a = this.data.classlevel, o = this.data.index + 1, n = this.data.addPrereviewLockAPI, i = this.data.count;
        this.addPrereviewLock(t, s, a, e, o, i, n), this.setData({
            prerevideo_play: false
        }), this.onShow();
    },
    closevideo: function () {
        var e = this;
        wx.showModal({
            title: "提示",
            content: "关闭视频无法完成关卡哦",
            success: function (t) {
                if (t.confirm) {
                    e.setData({
                        prerevideo_play: false
                    });
                } else t.cancel;
            }
        });
    },
    videotimechange: function (e) {
        var t = this.data.videoCurrent;
        if (1 != this.data.videoflg) {
            var s = e.detail.currentTime;
            s - t > 3 ? (this.setData({
                videoflg: 1
            }), this.videoContext.seek(t), this.videoContext.play(), this.setData({
                videoflg: 0
            })) : (t = s, this.setData({
                videoCurrent: t,
                videoflg: 0
            }));
        }
    },
    videoClick: function () {
        var e = this.data.videostatus;
        e ? (this.videoContext.pause(), e = false, this.setData({
            videostatus: e
        })) : (this.videoContext.play(), e = true, this.setData({
            videostatus: e
        }));
    },
    gotoSign: function () {
        var e = this.data.lessonno, t = wx.getStorageSync("nksession").nkuserid, s = this.data.classtype, a = this.data.classlevel, o = this.data.lessontype, n = this.data.lessonid, i = this.data.preIsFinishedAPI;
        app.request({
            url: i,
            data: {
                userid: t,
                lessonno: e,
                classtype: s,
                classlevel: a,
                lessontype: o,
                lessonid: n
            },
            success: function (t) {
                200 == t.data.code ? "-1" == t.data.lock ? wx.navigateTo({
                    url: "/pages/prereview/pages/prereviewend/prereviewend?lessonno=" + e + "&classtype=" + s + "&classlevel=" + a + "&lessontype=" + o
                }) : wx.showToast({
                    title: "关卡未完成",
                    icon: "none",
                    duration: 2e3
                }) : wx.showToast({
                    title: "服务异常，请重试。",
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },
    gotoWrongPart: function () {
        var e = this.data.lessonno, t = wx.getStorageSync("nksession").nkuserid, s = this.data.classtype, a = this.data.classlevel, o = this.data.lessontype, n = this.data.lessonid, i = this.data.preIsFinishedAPI, r = this.data.partList;
        app.request({
            url: i,
            data: {
                userid: t,
                lessonno: e,
                classtype: s,
                classlevel: a,
                lessontype: o,
                lessonid: n
            },
            success: function (e) {
                if (200 == e.data.code) if ("-1" == e.data.lock) {
                    for (var t = 0; t < r.length; t++) if (2 == r[t].type) {
                        var s = r[t].examid;
                        break;
                    }
                    wx.navigateTo({
                        url: "/pages/prereview/pages/examsum/examsum?exam_id=" + s
                    });
                } else wx.showToast({
                    title: "关卡未完成",
                    icon: "none",
                    duration: 2e3
                }); else wx.showToast({
                    title: "服务异常，请重试。",
                    icon: "none",
                    duration: 2e3
                });
            }
        });
    },

    gotoHwwall: function () {
        var e = this.data.classlevel, t = this.data.lessonno, s = this.data.lessonid, a = this.data.starttime, o = this.data.pflg;
        wx.navigateTo({
            url: "/pages/prereview/pages/homeworkwall/homeworkwall?classlevel=" + e + "&lessonno=" + t + "&lessonid=" + s + "&starttime=" + a + "&pflg=" + o
        });
    },
    feedbackAction: function (e) {
        var t = e.currentTarget.dataset.classid, s = e.currentTarget.dataset.lessonid, a = e.currentTarget.dataset.tid, o = wx.getStorageSync("nksession").nkuserid;
        if (t && s && o) {
            var n = "/pages/index/feedback/feedback?classid=" + t + "&lessonid=" + s + "&tid=" + a + "&userid=" + o;
            console.log(n), wx.navigateTo({
                url: n
            });
        } else wx.showToast({
            title: "课节暂停评价或登录过期。",
            icon: "none",
            duration: 3e3
        });
    },
    replayAction: function (t) {
        var s = t.currentTarget.dataset.lessonname, a = t.currentTarget.dataset.cclassid, o = t.currentTarget.dataset.clessonid;
        null != a || null != o ? app.request({
            url: this.data.getReplayApi,
            data: {
                sessionid: wx.getStorageSync("nksession").nksessionid,
                userid: wx.getStorageSync("nksession").nkuserid,
                lessonname: s,
                cclassid: a,
                clessonid: o,
                serviceid: 2
            },
            success: function (t) {
                if (console.log("服务器返回status：" + t.data.status), "200" == t.data.status) wx.showToast({
                    title: "申请回放成功\r\n回放链接已发送至「Compass Kids」微信公众号",
                    icon: "none",
                    duration: 3e3
                }); else if ("401" == t.data.status) wx.showToast({
                    title: "该课节暂未开放回放\r\n请联系专属班主任",
                    icon: "none",
                    duration: 3e3
                }); else if ("403" == t.data.status) wx.showToast({
                    title: "申请回放失败\r\n旷课课节不支持回放功能",
                    icon: "none",
                    duration: 3e3
                }); else if ("404" == t.data.status) wx.showToast({
                    title: "申请回放失败\r\n请联系专属班主任",
                    icon: "none",
                    duration: 3e3
                }); else if ("500" == t.data.status) wx.showToast({
                    title: "申请回放失败\r\n由于您未绑定「Compass Kids」微信公众号\r\n暂无法接收回放服务信息",
                    icon: "none",
                    duration: 3e3
                }); else {
                    var s;
                    wx.showToast((e(s = {
                        title: "申请回放失败\r\n请联系专属班主任",
                        icon: "none"
                    }, "icon", "none"), e(s, "duration", 3e3), s));
                }
            }
        }) : wx.showToast({
            title: "该课节暂未开放回放\r\n请联系专属班主任",
            icon: "none",
            duration: 3e3
        });
    },
    gotoClassAction: function (t) {
        var s = t.currentTarget.dataset.lessonname, a = t.currentTarget.dataset.cclassid, o = t.currentTarget.dataset.clessonid, n = t.currentTarget.dataset.lock;
        if (n) return console.log(n), void wx.showToast({
            title: "该课程还未解锁。",
            icon: "none",
            duration: 3e3
        });
        "null" != a && "null" != o ? app.request({
            url: this.data.gotoClassApi,
            data: {
                sessionid: wx.getStorageSync("nksession").nksessionid,
                userid: wx.getStorageSync("nksession").nkuserid,
                lessonname: s,
                cclassid: a,
                clessonid: o,
                serviceid: 1
            },
            success: function (t) {
                if (console.log("服务器返回status：" + t.data.status), "200" == t.data.status) wx.showToast({
                    title: "申请监课成功\r\n监课链接已发送至「Compass Kids」微信公众号",
                    icon: "none",
                    duration: 3e3
                }); else if ("401" == t.data.status) wx.showToast({
                    title: "该课节暂未排课\r\n请于开课当日16:00以后申请监课",
                    icon: "none",
                    duration: 3e3
                }); else if ("404" == t.data.status) wx.showToast({
                    title: "申请监课失败\r\n请联系专属班主任",
                    icon: "none",
                    duration: 3e3
                }); else if ("500" == t.data.status) wx.showToast({
                    title: "申请监课失败\r\n由于您未绑定「Compass Kids」微信公众号\r\n暂无法接监课放服务信息",
                    icon: "none",
                    duration: 3e3
                }); else {
                    var s;
                    wx.showToast((e(s = {
                        title: "申请监课失败\r\n请联系专属班主任",
                        icon: "none"
                    }, "icon", "none"), e(s, "duration", 3e3), s));
                }
            }
        }) : wx.showToast({
            title: "该课节暂未排课\r\n请于开课当日16:00以后申请监课",
            icon: "none",
            duration: 3e3
        });
    },
    resetLock: function (e) {
        var t = this.data.yxresetflg, s = this.data.fxresetflg;
        if (0 != t && 0 != s) {
            var a = this.data.userid, o = this.data.lessonid, n = this.data.classtype, i = this.data.lessontype, r = this.data.classlevel, d = this.data.lessonno, l = this.data.resetLockAPI, c = this;
            wx.showModal({
                title: "重置提示",
                content: "重置后将重新闯关，\n是否重置？",
                cancelText: "再想想",
                confirmText: "确定重置",
                success: function (e) {
                    e.confirm ? app.request({
                        url: l,
                        method: "POST",
                        data: {
                            classtype: n,
                            classlevel: r,
                            lessonno: d,
                            lessontype: i,
                            lessonid: o,
                            userid: a
                        },
                        header: {
                            "content-type": "application/x-www-form-urlencoded"
                        },
                        success: function (e) {
                            if ("200" == e.data.code) {
                                var t = new Array(), s = new Array(), a = new Array();
                                t.type = e.data.lessontype, s.dataset = t, a.currentTarget = s, c.optionselectorChange(a);
                            } else wx.showToast({
                                icon: "none",
                                title: e.data.error,
                                duration: 3e3
                            });
                        }
                    }) : e.cancel;
                }
            });
        } else {
            if (0 == t) var u = "完成所有关卡后可重置哦，\n前三次重做可得更多小象币。"; else u = "完成所有关卡后可重置哦，\n前三次重做可得更多小象币。";
            wx.showModal({
                title: "重置提示",
                content: u,
                showCancel: false,
                confirmText: "我知道了",
                confirmColor: "#1edd14",
                success: function (e) {
                    e.confirm;
                }
            });
        }
    }
});
