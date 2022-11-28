const app = getApp()

Page({
    data: {
        loginAPI: app.url("/login"), // 登录API地址
        user: "", // 用户名
        passwd: "", // 密码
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
    loginTab: function () { // 登录操作
        const that = this
        app.request({ // 发起请求
            url: that.data.loginAPI,
            data: {
                user: that.data.user,
                passwd: that.data.passwd
            },
            success(res) { // 请求成功回调
                if (String(res.statusCode).match(/2\d\d/)) { // 检查状态码是否为2xx
                    app.globalData.token = res.data
                    wx.setStorage({ // 将token存储到本地
                        "key": "token",
                        "data": res.data
                    })
                    if (res.statusCode == 206) { // 如果状态码为206，表示是管理员登录
                        app.globalData.admin = true
                        wx.setStorage({ // 将管理员状态存储到本地
                            "key": "admin",
                            "data": true
                        })
                    }

                    wx.reLaunch({ // 重新加载页面
                        url: '/pages/mylesson/index',
                        success() {
                            // 获取当前页面实例
                            // const page = getCurrentPages().pop();
                            // page.onLoad()
                            wx.showToast({ // 显示登录成功提示
                                title: '登录成功',
                                icon: 'success',
                                duration: 2 * 1000,
                                mask: false
                            })
                        }
                    })
                } else { // 如果状态码不是2xx，显示错误提示
                    wx.showToast({ // 显示错误提示
                        title: res.data,
                        duration: 5 * 1000,
                        icon: 'error',
                        mask: false
                    })
                }
            }
        })
    },
    onShareAppMessage: function (s) { // 分享功能
        return {
            title: "Compass Kids-登录",
            path: "/pages/lessonindex/lessonindex",
            success: function (s) { },
            fail: function (s) { }
        };
    }
});






