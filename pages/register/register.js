const app = getApp()

Page({
    data: {
        sendVerifyUrl: "https://www.compass-kids.com/Vapp/User/sendVerifyAction",
        resetUserUrl: "https://www.compass-kids.com/Vapp/User/resetUserAction",
        regUserUrl: "https://www.compass-kids.com/Vapp/User/regUserAction",
        BindWxUrl: "https://www.compass-kids.com/Vapp/User/BindWx",
        navimgurl: "/static/slider.jpg",
        user: "",
        phone: NaN,
        email: "",
        openid: "",
        passwd: "",
        code: "",

        ageset: ["请选择年龄", "3岁", "4岁", "5岁", "6岁", "7岁", "8岁", "9岁", "10岁", "11岁", "12岁", "13岁", "14岁", "15岁", "15岁以上"],
        forgotten: !1,
        ageindex: 0,
        z: "验证",
        currentTime: 61,
        disabled: !1
    },
    getPhoneNumber(e) {
        console.log(e.detail.code)
    },
    wxlogin() {
        const that = this
        wx.login({
            success: function (a) {
                // debugger
                var o = a.code;
                o && console.log("获取用户登录凭证：" + o), app.request({
                    url: that.data.BindWxUrl,
                    data: {
                        code: o
                    },
                    success: function (e) {
                        // debugger
                        switch (e.statusCode) {
                            case 200:
                                that.setData({
                                    openid: e.data
                                })
                                break;

                            default:
                                wx.showToast({
                                    title: e.data,
                                    icon: "none",
                                    duration: 5 * 1000
                                });
                        }
                    }
                });
            },
            fail: function (e) {
                console.log("获取登录态失败：" + e.errMsg);
            }
        })
    },
    genEnCode(length, hasNum, hasChar, hasSymbol, caseSense, lowerCase) {
        var m = "";
        if (hasNum == "0" && hasChar == "0" && hasSymbol == "0") return m;
        for (var i = length; i >= 0; i--) {
            var num = Math.floor((Math.random() * 94) + 33);
            if (
                (
                    (hasNum == "0") && ((num >= 48) && (num <= 57))
                ) || (
                    (hasChar == "0") && ((
                        (num >= 65) && (num <= 90)
                    ) || (
                        (num >= 97) && (num <= 122)
                    ))
                ) || (
                    (hasSymbol == "0") && ((
                        (num >= 33) && (num <= 47)
                    ) || (
                        (num >= 58) && (num <= 64)
                    ) || (
                        (num >= 91) && (num <= 96)
                    ) || (
                        (num >= 123) && (num <= 127)
                    ))
                )
            ) {
                i++;
                continue;
            }
            m += String.fromCharCode(num);
        }
        if (caseSense == "0") {
            m = (lowerCase == "0") ? m.toUpperCase() : m.toLowerCase();
        }
        return m
    },
    genPasswd() {
        const m = this.genEnCode(11, 1, 1, 1)
        // debugger
        this.setData({
            passwd: m
        })
        wx.setClipboardData({
            data: m,
            success() {
                wx.showToast({
                    title: '已将您的高安全性密码复制到剪贴板',
                    icon: 'none',
                    duration: 5 * 1000
                })
            }
        })
    },
    genUser() {
        const m = this.genEnCode(3, 1, 1, 0, 1, 1)
        // debugger
        this.setData({
            user: m
        })
        wx.setClipboardData({
            data: m,
            success() {
                wx.showToast({
                    title: '已将您的账号复制到剪贴板',
                    icon: 'none',
                    duration: 5 * 1000
                })
            }
        })
    },
    onLoad: function (e) {
        this.setData({
            forgotten: e.forgotten,
            user: e.user
        }), wx.setNavigationBarTitle({
            title: "Compass Kids"
        });
    },
    bindPickerChange: function (e) {
        this.setData({
            ageindex: e.detail.value
        });
    },
    unable(event) {
        // debugger
        wx.showToast({
            title: `${event.currentTarget.dataset.type}: 小程序暂无权限，请等待小程序转移至企业账号。`,
            icon: "none",
            duration: 5 * 1000
        })
    },
    verifyInputEvent: function (e) {
        this.setData({
            verifycode: e.detail.value
        });
    },
    signupTab: function () {
        var e = "register?forgotten=0&user=" + this.data.user;
        wx.navigateTo({
            url: e
        });
    },
    getverifyTap: function (e) {
        var s = this.data.user;
        if ("" != s)
            if (/^(1)\d{10}$/.test(s)) {
                if (!this.data.disabled) {
                    this.setData({
                        disabled: !0
                    });
                    var t = this,
                        a = this.data.currentTime,
                        n = setInterval(function () {
                            a--, t.setData({
                                verifytext: ("0" + a).slice(-2) + "秒"
                            }), a <= 0 && (clearInterval(n), t.setData({
                                verifytext: "重发",
                                currentTime: 61,
                                disabled: !1
                            }));
                        }, 1e3);
                    app.request({
                        url: this.data.sendVerifyUrl,
                        data: {
                            user: this.data.user
                        },
                        success: function (e) {
                            0 == e.statusCode || wx.showToast({
                                title: "取得验证码失败(" + e.statusCode + "),请咨询专属班主任。",
                                icon: "none"
                            });
                        }
                    });
                }
            } else wx.showToast({
                title: "您输入的手机号码不存在。",
                icon: "none"
            });
        else wx.showToast({
            title: "请输入绑定手机号码。",
            icon: "none"
        });
    },
    resetUserTap: function () {
        var e = this,
            s = this.data.user,
            t = this.data.passwd,
            a = this.data.verifycode;
        "" != s ? /^((13[0-9])|(14[5|7|9])|(15([0-3]|[5-9]))|(166)|(17[0-3,5-8])|(18[0-9])|(19[8-9]))\d{8}$/.test(s) ? "" != t ? "" != a ? wx.login({
            success: function (n) {
                var o = n.code;
                o && console.log("获取用户登录凭证：" + o), app.request({
                    url: e.data.resetUserUrl,
                    data: {
                        user: s,
                        passwd: t,
                        yzm: a,
                        code: o,
                        phone: e.data.phone,

                    },
                    success: function (e) {
                        switch (console.log("服务器返回status：" + e.statusCode), e.statusCode) {
                            case "0":
                                console.log("服务器返回userid：" + e.data.userid), console.log("服务器返回sessionid：" + e.data.sessionid),
                                    console.log("服务器返回data：" + e.data), wx.setStorage({
                                        key: "session",
                                        data: {
                                            user: s,
                                            token: e.data.userid,
                                            userstatus: e.data.userstatus,
                                            userenname: e.data.enname,
                                            userage: e.data.age,
                                            level: e.data.level,
                                            ccid: e.data.ccid,
                                            classid: e.data.classid,
                                            classadmin: e.data.classadmin,
                                            sessionid: e.data.sessionid,
                                            bindcode: e.data.bindcode
                                        },
                                        success: function (e) {
                                            console.log(e), wx.switchTab({
                                                url: "/pages/lessonindex/lessonindex",
                                                success: function (e) {
                                                    var s = getCurrentPages().slice(-1)[0];
                                                    null != s && null != s && s.onLoad();
                                                }
                                            });
                                        }
                                    });
                                break;

                            case "1":
                                wx.showToast({
                                    title: "手机号未注册。",
                                    icon: "none"
                                });
                                break;

                            case "2":
                                wx.showToast({
                                    title: "微信认证失败。",
                                    icon: "none"
                                });
                                break;

                            case "3":
                                wx.showToast({
                                    title: "SESSION分配失败。",
                                    icon: "none"
                                });
                                break;

                            case "9":
                                wx.showToast({
                                    title: "参数不正。",
                                    icon: "none"
                                });
                                break;

                            default:
                                wx.showToast({
                                    title: "其他错误。",
                                    icon: "none"
                                });
                        }
                    }
                });
            },
            fail: function (e) {
                console.log("获取登录态失败：" + e.errMsg);
            }
        }) : wx.showToast({
            title: "请输入验证码。",
            icon: "none"
        }) : wx.showToast({
            title: "请输入密码。",
            icon: "none"
        }) : wx.showToast({
            title: "您输入的手机号码不存在。",
            icon: "none"
        }) : wx.showToast({
            title: "请输入手机号码。",
            icon: "none"
        });
    },
    registerUserTap: function () {
        // debugger
        var e = this,
            s = this.data.user
        const url = this.data.code ? this.data.resetUserUrl : this.data.regUserUrl
        const data = {
            user: s,
            phone: e.data.phone,
            email: e.data.email,
            openid: e.data.openid,
            passwd: e.data.passwd,
            code: e.data.code
        }
        // debugger
        Object.keys(data).map(key => {
            if (!data[key]) {
                delete data[key]
            }
        })
        // debugger
        app.request({
            url,
            data,
            success: function (e) {
                // debugger
                switch (e.statusCode) {
                    case 200:
                        wx.navigateBack()
                        wx.showToast({
                            title: '注册成功！',
                            icon: 'success'
                        })
                        break;

                    default:
                        // debugger
                        wx.showToast({
                            title: e.data,
                            icon: "none",
                            duration: 5 * 1000
                        });
                }
            }
        });


    },
    onShareAppMessage: function (e) {
        return {
            title: "",
            path: "/pages/register/register",
            success: function (e) {},
            fail: function (e) {}
        };
    }
});