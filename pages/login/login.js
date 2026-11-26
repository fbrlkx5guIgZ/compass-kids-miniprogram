const app = getApp()

Page({
    data: {
        loginAPI: "https://www.compass-kids.com/login",
        user: "",
        passwd: ""
    },
    onLoad: function () {
        wx.checkSession({
            success: function (s) {
                console.log(s);
            },
            fail: function (s) {
                wx.clearStorage();
            }
        });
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
        var s = "register?forgotten=1&user=" + this.data.user;
        console.log(s), wx.navigateTo({
            url: s
        });
    },
    signupTab: function () {
        wx.navigateTo({
            url: "/pages/register/register"
        });
    },
    loginTab: function () {
        const that = this
        app.request({
            url: that.data.loginAPI,
            data: {
                user: that.data.user,
                passwd: that.data.passwd
            },
            success(res) {
                // debugger
                if (String(res.statusCode).match(/2\d\d/)) {
                    // debugger
                    app.globalData.token = res.data
                    wx.setStorage({
                        "key": "token",
                        "data": res.data
                    })
                    if (res.statusCode == 206) {
                        app.globalData.admin = true
                        wx.setStorage({
                            "key": "admin",
                            "data": true
                        })
                    }

                    wx.reLaunch({
                        url: '/pages/mylesson/mylesson',
                        success() {
                            const page = getCurrentPages().slice(-1)[0]
                            page.onLoad()
                            // debugger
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