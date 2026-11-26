var n = getApp();

const app = getApp()
Page({
    data: {
        authAPI: "https://www.compass-kids.com/Vapp/User/userAuthAction"
    },
    onLoad: function () {
        wx.checkSession({
            success: function (n) {
                console.log(n);
            },
            fail: function (n) {
                wx.clearStorage();
            }
        });
        var n = app.globalData.token || [];
        console.log('token' + n)
    },
    signupTab: function () {
        wx.navigateTo({
            url: "/pages/login/login"
        });
    },
    authBindTap: function (a) {
        var e = this;
        console.log(a), wx.login({
            success: function (a) {
                console.log(a);
                var s = a.code;
                if (!s) return console.log("获取登录态失败：" + a.errMsg), void wx.showToast({
                    title: a.errMsg,
                    icon: "none"
                });
                console.log("获取用户登录凭证：" + s), wx.getUserInfo({
                    success: function (a) {
                        var o = a.userInfo.nickName,
                            t = a.userInfo.avatarUrl;
                        app.request({
                            url: e.data.authAPI,
                            data: {
                                code: s,
                                nickname: o,
                                photo: t
                            },
                            success: function (a) {
                                switch (console.log("服务器返回status：" + JSON.stringify(a)), a.statusCode) {
                                    case "0":
                                        console.log("服务器返回data：" + a.data);
                                        var e = {
                                            user: a.data.user,
                                            token: a.data.userid,
                                            userstatus: a.data.userstatus,
                                            userenname: a.data.enname,
                                            userage: a.data.age,
                                            level: a.data.level,
                                            ccid: a.data.ccid,
                                            classid: a.data.classid,
                                            classadmin: a.data.classadmin,
                                            sessionid: a.data.sessionid,
                                            bindcode: a.data.bindcode,
                                            photo: a.data.photo,
                                            nickname: a.data.nickname,
                                            visualflg: a.data.visualflg
                                        };
                                        n.globalData.userInfo = e, wx.setStorageSync("zread_userid", a.data.zread_userid),
                                            wx.setStorage({
                                                key: "session",
                                                data: e,
                                                success: function (n) {
                                                    wx.switchTab({
                                                        url: "/pages/lessonindex/lessonindex",
                                                        success: function (n) {
                                                            var a = getCurrentPages().slice(-1)[0];
                                                            null != a && null != a && a.onLoad();
                                                        }
                                                    });
                                                }
                                            });
                                        break;

                                    default:
                                        wx.showToast({
                                            title: "绑定用户不存在,请通过账号登陆。",
                                            icon: "none",
                                            duration: 3e3
                                        }), setTimeout(function () {
                                            wx.navigateTo({

                                            });
                                        }, 1e3);
                                }
                            },
                            fail: function (n) {
                                wx.showToast({
                                    title: "授权失败：" + n.errMsg,
                                    icon: "none"
                                });
                            }
                        });
                    },
                    fail: function () {
                        wx.showToast({
                            title: "授权失败：用户拒绝",
                            icon: "none"
                        });
                    }
                });
            },
            fail: function (n) {
                console.log("获取登录态失败：" + n.errMsg);
            }
        });
    },
    onShareAppMessage: function (n) {
        return {
            title: "Compass Kids",
            path: "/pages/lessonindex/lessonindex",
            success: function (n) {},
            fail: function (n) {}
        };
    },
    cancelTab: function () {
        wx.navigateBack();
    }
});