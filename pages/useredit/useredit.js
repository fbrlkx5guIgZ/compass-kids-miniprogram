var a = require("../../@babel/runtime/helpers/defineProperty"),
    e = getApp(),
    s = require("../../utils/qiniuUploader.js");

const app = getApp()
Page({
    data: {
        getUserInfoApi: "https://www.compass-kids.com/Vapp/User/getUserInfo",
        setUserInfoApi: "https://www.compass-kids.com/Vapp/User/exitUserInfo",
        session: {},
        uid: "",
        portrait: "/static/nologin.png",
        navimgurl: "/static/header.jpg",
        birthdaystart: "1970-01-01",
        birthdayend: "",
        username: "",
        userenname: "",
        birthday: "未设置",
        dizhi: "",
        dizhidetail: "",
        addressDisplay: "未设置",
        notifylongterm: !0,
        notifyelse: !0,
        menuType: 0,
        begin: null,
        status: 1,
        end: null,
        isVisible: !1,
        animationData: {},
        animationAddressMenu: {},
        addressMenuIsShow: !1,
        value: [0, 0, 0],
        provinces: [],
        citys: [],
        areas: [],
        province: "",
        city: "",
        area: "",
        areaInfo: ""
    },
    onLoad: function () {
        var n = this;
        var o = new Date(),
            r = o.getFullYear() + "-" + ("0" + (o.getMonth() + 1)).slice(-2) + "-" + ("0" + o.getDate()).slice(-2);
        this.setData({
            birthdayend: r
        });
        var l = wx.createAnimation({
            duration: 500,
            transformOrigin: "50% 50%",
            timingFunction: "ease"
        });
        this.animation = l, app.request({
            url: this.data.getUserInfoApi,
            data: {},
            success: function (res) {
                if (200 == res.statusCode) {
                    var user = res.data.data || res.data;
                    var address = String(user.dizhi || "").split(",");
                    var addressDisplay = address.filter(Boolean).join(" ") || "未设置";
                    var u = user.wechat,
                        c = !0,
                        h = !0;
                    0 == u ? (c = !1, h = !1) : 1 == u ? (c = !0, h = !1) : 2 == u ? (c = !1, h = !0) : 9 == u && (c = !0,
                        h = !0), n.setData({
                        uid: user.uid || user.id || "未设置",
                        portrait: user.photo || user.portrait || "/static/nologin.png",
                        username: user.cname || user.name || "未设置",
                        userenname: user.cname_en || user.enname || "未设置",
                        birthday: user.day || "未设置",
                        areaInfo: address.slice(0, 3).filter(Boolean).join(" "),
                        dizhidetail: address.slice(3).filter(Boolean).join(","),
                        addressDisplay: addressDisplay,
                        notifylongterm: c,
                        notifyelse: h
                    })
                } else {
                    wx.showToast({
                        title: "基本信息加载失败",
                        icon: "none"
                    })
                }
            },
            fail: function () {
                wx.showToast({
                    title: "基本信息加载失败",
                    icon: "none"
                })
            }
        }), wx.setNavigationBarTitle({
            title: "基本信息修改"
        }), s.init({
            region: "ECN",
            uptokenURL: "https://www.compass-kids.com/Api/Qiniu/getUploadTokenNkImg",
            domain: "https://img.nicekid.com",
            shouldUseQiniuFileName: !0
        });
    },
    usernameInputEvent: function (a) {
        this.setData({
            username: a.detail.value
        });
    },
    userennameInputEvent: function (a) {
        this.setData({
            userenname: a.detail.value
        });
    },
    dizhidetailInputEvent: function (a) {
        this.setData({
            dizhidetail: a.detail.value
        });
    },
    checkboxChange: function (a) {
        console.log("checkbox发生change事件，携带value值为：", a.detail.value);
        var e = a.detail.value;
        2 == e.length ? this.setData({
            notifylongterm: !0,
            notifyelse: !0
        }) : 1 == e.length ? "1" == e[0] ? this.setData({
            notifylongterm: !0,
            notifyelse: !1
        }) : this.setData({
            notifylongterm: !1,
            notifyelse: !0
        }) : this.setData({
            notifylongterm: !1,
            notifyelse: !1
        });
    },
    selectDistrict: function (a) {},
    showMenuTap: function (a) {
        console.log("selectState");
        var e = a.currentTarget.dataset.type;
        1 != this.data.isVisible ? (this.setData({
            menuType: e
        }), this.startAnimation(!0, 0)) : this.startAnimation(!1, -200);
    },
    hideMenuTap: function (a) {
        this.startAnimation(!1, -200);
    },
    startAddressAnimation: function (a) {
        console.log(a), a ? this.animation.translateY("0vh").step() : this.animation.translateY("50vh").step(),
            this.setData({
                animationAddressMenu: this.animation.export(),
                addressMenuIsShow: a
            });
    },
    cityCancel: function (a) {
        this.startAddressAnimation(!1);
    },
    citySure: function (a) {
        this.data.city;
        var e = this.data.value;
        this.startAddressAnimation(!1);
        var t = this.data.provinces[e[0]].name + "," + this.data.citys[e[1]].name + "," + this.data.areas[e[2]].name;
        this.setData({
            areaInfo: t
        });
    },
    hideCitySelected: function (a) {
        console.log(a), this.startAddressAnimation(!1);
    },
    cityChange: function (a) {
        console.log(a);
        var e = a.detail.value,
            s = this.data.provinces,
            n = this.data.citys,
            i = (this.data.areas,
                e[0]),
            o = e[1],
            r = e[2];
        console.log(this.data);
    },
    submitTap: function () {
        var a = this;
        if (0 == this.data.isedit) wx.showModal({
            title: "提示",
            content: "宝贝生日信息设置之后将无法修改,是否确定提交？",
            confirmText: "确定",
            cancelText: "再改改",
            success: function (e) {
                if (e.confirm) {
                    var t = a.data.areaInfo + "," + a.data.dizhidetail,
                        s = 9,
                        n = a.data.notifylongterm,
                        i = a.data.notifyelse;
                    s = 1 == n && 1 == i ? 9 : 1 == n ? 1 : 1 == i ? 2 : 0, app.request({
                        url: a.data.setUserInfoApi,
                        data: {
                            token: app.globalData.token,
                            token: a.data.uid,
                            cname: a.data.username,
                            cname_en: a.data.userenname,
                            day: a.data.birthday,
                            age: a.data.age,
                            dizhi: t,
                            wechat: s
                        },
                        success: function (e) {
                            200 == e.statusCode ? (a.data.username = a.data.userenname, a.data.age = e.data.age,
                                wx.setStorageSync("session", a.data.session), wx.switchTab({
                                    url: "/pages/my/my",
                                    success: function (a) {
                                        var e = getCurrentPages().slice(-1)[0];
                                        null != e && null != e && e.onLoad();
                                    }
                                })) : wx.showToast({
                                title: "设置失败，请咨询专属班主任。",
                                icon: "none"
                            });
                        }
                    });
                } else if (e.cancel) return;
            }
        });
        else {
            var e = this.data.areaInfo + "," + this.data.dizhidetail,
                t = 9,
                s = this.data.notifylongterm,
                n = this.data.notifyelse;
            t = 1 == s && 1 == n ? 9 : 1 == s ? 1 : 1 == n ? 2 : 0, app.request({
                url: this.data.setUserInfoApi,
                data: {
                    token: app.globalData.token,
                    token: this.data.uid,
                    cname: this.data.username,
                    cname_en: this.data.userenname,
                    day: this.data.birthday,
                    age: this.data.age,
                    dizhi: e,
                    wechat: t
                },
                success: function (e) {
                    200 == e.statusCode ? (a.data.username = a.data.userenname, a.data.age = e.data.age,
                        wx.setStorageSync("session", a.data.session), wx.switchTab({
                            url: "/pages/my/my",
                            success: function (a) {
                                var e = getCurrentPages().slice(-1)[0];
                                null != e && null != e && e.onLoad();
                            }
                        })) : wx.showToast({
                        title: "设置失败，请咨询专属班主任。",
                        icon: "none"
                    });
                }
            });
        }
    },
    logoutTab: function () {
        e.globalData.BackgroundAudioManager && e.globalData.BackgroundAudioManager.stop()
        e.globalData.token = null
        e.globalData.admin = false
        wx.removeStorageSync("token")
        wx.removeStorageSync("zread_userid")
        wx.removeStorageSync("admin")
        wx.reLaunch({
            url: '/pages/my/my',
            success() {
                const page = getCurrentPages().slice(-1)[0]
                // debugger
                page.onLoad()
            }
        })

    },
    onShareAppMessage: function (a) {
        return {
            title: "Compass Kids",
            path: "/pages/lessonindex/lessonindex",
            success: function (a) {},
            fail: function (a) {}
        };
    },
    gotoUserEdit: function () {
        var a = this;
        wx.chooseImage({
            count: 1,
            sizeType: ["original", "compressed"],
            sourceType: ["album", "camera"],
            success: function (e) {
                wx.showLoading({
                    title: "上传中……",
                    mask: !0
                });
                var t = e.tempFilePaths[0];
                console.log(t), s.upload(t, function (e) {
                    console.log("七牛云上传成功，视频地址：" + e.fileUrl);
                    var t = e.fileUrl;
                    a.editUserImg(t);
                }, function (a) {
                    wx.hideLoading();
                }, null, function (a) {
                    console.log("上传进度", a.progress), console.log("已经上传的数据长度", a.totalBytesSent), console.log("预期需要上传的数据总长度", a.totalBytesExpectedToSend);
                }, function (e) {
                    return a.setData({
                        cancelTask: e
                    });
                });
            }
        });
    },
    editUserImg: function (a) {
        var e = this,
            t = app.globalData.token,
            s = this.data.session;
        app.request({
            url: "https://www.compass-kids.com/Vapp/User/editUserImg",
            data: {
                id: t,
                url: a
            },
            success: function (t) {
                wx.hideLoading(), 200 == t.statusCode ? (s.photo = a, e.setData({
                    session: s
                })) : wx.showToast({
                    icon: "fail",
                    title: "上传失败"
                });
            },
            fail: function () {
                wx.hideLoading();
            }
        });
    }
});
