const app = getApp()

Page({
    data: {
        loginAPI: "https://www.compass-kids.com/login",
        user: "",
        passwd: "",
        loggingIn: false
    },
    onLoad: function () {
        var s = app.globalData.token || [];
        console.log('token:' + s)
    },
    userInputEvent: function (s) {
        this.setData({
            user: s.detail.value
        });
    },
    passInputEvent: function (s) {
        this.setData({
            passwd: s.detail.value
        });
    },
    forgottenTab: function () {
        wx.navigateTo({
            url: "/pages/resetpassword/resetpassword?user=" + encodeURIComponent(this.data.user)
        });
    },
    signupTab: function () {
        wx.navigateTo({
            url: "/pages/register/register?user=" + encodeURIComponent(this.data.user)
        });
    },
    loginTab: function () {
        const user = this.data.user.trim()
        if (!user) {
            wx.showToast({
                title: '请输入账号',
                icon: 'none'
            })
            return
        }
        if (!this.data.passwd) {
            wx.showToast({
                title: '请输入密码',
                icon: 'none'
            })
            return
        }
        if (this.data.loggingIn) {
            return
        }
        const that = this
        this.setData({
            user,
            loggingIn: true
        })
        app.request({
            url: that.data.loginAPI,
            data: {
                user,
                passwd: that.data.passwd
            },
            success(res) {
                // debugger
                if (String(res.statusCode).match(/2\d\d/)) {
                    // debugger
                    app.globalData.token = res.data
                    wx.setStorageSync("token", res.data)
                    if (res.statusCode == 206) {
                        app.globalData.admin = true
                        wx.setStorageSync("admin", true)
                    } else {
                        app.globalData.admin = false
                        wx.removeStorageSync("admin")
                    }

                    wx.reLaunch({
                        url: '/pages/mylesson/mylesson',
                        success() {
                            wx.showToast({
                                title: '登录成功',
                                icon: 'success',
                                duration: 2 * 1000
                            })
                        }
                    })


                } else {
                    wx.showToast({
                        title: res.data,
                        duration: 5 * 1000,
                        icon: 'error'
                    })
                }
            },
            fail() {
                wx.showToast({
                    title: '网络异常，请稍后重试',
                    icon: 'none'
                })
            },
            complete() {
                that.setData({
                    loggingIn: false
                })
            }
        })
    },
    onShareAppMessage: function (s) {
        return {
            title: "Compass Kids",
            path: "/pages/lessonindex/lessonindex",
            success: function (s) {},
            fail: function (s) {}
        };
    }
});
