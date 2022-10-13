// pages/my/index.js
const app = getApp(); // 获取应用实例
Page({
    data: {
        getRlTagApi: "/Vapp/User/getRlTagAction",
        userBindAPI: "/Vapp/User/userBindAction",
        refreshUserAPI: "/Vapp/User/refreshUserAction",
        navimgurl: "/huiben/material/vapp/videobg.jpg",
        userInfo: {},
        hasUserInfo: false,
        nksession: {},
        sflag: false,
        pages: [],
        showBindUser: true,
        isLogin: false,
    },
    onShow: function () {
        var that = this;
        wx.checkSession({ // 检查登录状态
            success: function (e) {
                console.log(e);
                var nksession = wx.getStorageSync("nksession") || [];
                console.log(nksession), // 如果缓存中没有用户信息，则清除缓存并设置状态
                    0 == nksession.length || null == nksession.nkphoto ? (wx.clearStorage(), that.setData({
                        nksession: nksession,
                        sflag: false
                    })) : app.request({ // 请求服务器获取用户信息
                        url: that.data.refreshUserAPI,
                        data: { // 传递用户ID和会话ID
                            userid: nksession.nkuserid,
                            sessionid: nksession.nksessionid
                        },
                        success: function (e) { // 成功获取用户信息后更新状态
                            console.log("服务器返回data：" + e.data),
                                nksession.nkuserstatus = e.data.userstatus,
                                nksession.nkuserenname = e.data.enname,
                                nksession.nkuserage = e.data.age,
                                nksession.nklevel = e.data.level,
                                nksession.nkccid = e.data.ccid,
                                nksession.nkclassid = e.data.classid,
                                nksession.nkclassadmin = e.data.classadmin,
                                nksession.nkphoto = e.data.photo,
                                nksession.nknickname = e.data.nickname,
                                nksession.mlleft = e.data.mlleft,
                                nksession.nklevel_str = e.data.level_str,
                                nksession.integral = e.data.integral ? e.data.integral : 0,
                                nksession.havereset = !!e.data.havereset && e.data.havereset,
                                nksession.isspuser = !!e.data.isspuser && e.data.isspuser,
                                nksession.visualflg = e.data.visualflg;

                            var t = e.data.pages; // 获取页面数据
                            e.data.zread_userid && wx.setStorage({ // 将阅读用户ID存储到缓存中
                                key: "zread_userid",
                                data: e.data.zread_userid
                            }),
                                wx.setStorage({ // 将用户信息存储到缓存中
                                    key: "nksession",
                                    data: nksession
                                }),
                                that.setData({ // 更新页面数据
                                    nksession: nksession,
                                    pages: t,
                                    sflag: true
                                });
                        }
                    });
            },
            fail: function (e) { // 登录状态失效时清除缓存并设置状态
                wx.clearStorage(),
                    that.setData({ // 设置初始状态
                        nksession: {},
                        sflag: false
                    });
            }
        });

        wx.setNavigationBarTitle({ // 设置页面标题
            title: "我的"
        });
        this.setData({
            isLogin: app.globalData.token ? true : false
        });
    },
    getUserInfo: function (e) {
        console.log(e), app.globalData.userInfo = e.detail, this.setData({
            userInfo: e.detail,
            hasUserInfo: true
        });
    },
    editUser: function (e) {
        wx.navigateTo({
            url: "/pages/index/useredit"
        });
    },
    onShareAppMessage: function (e) {
        return {
            title: "Compass Kids-个人中心",
            path: "/pages/index/my",
            success: function (e) { },
            fail: function (e) { }
        };
    },
    gotoUserEdit: function () {
        var that = this;
        wx.chooseImage({
            count: 1,
            sizeType: ["original", "compressed"],
            sourceType: ["album", "camera"],
            success: function (a) {
                wx.showLoading({ // 显示加载提示
                    title: "上传中...",
                    mask: true
                });
                var t = a.tempFilePaths[0]; // 获取选择的图片路径
                console.log(t)

                wx.hideLoading(); // 隐藏加载提示
                wx.showToast({
                    title: "功能未实现",
                    icon: "none"
                });
            }
        });
    },
    editUserImg: function (e) {
        var s = this, a = wx.getStorageSync("nksession").nkuserid, t = this.data.nksession;
        app.request({
            url: "/Vapp/User/editUserImg",
            data: {
                id: a,
                url: e
            },
            success: function (a) {
                wx.hideLoading(), 200 == a.data.code ? (t.nkphoto = e, s.setData({
                    nksession: t
                })) : wx.showToast({
                    icon: "fail",
                    title: "上传失败"
                });
            },
            fail: function () {
                wx.hideLoading();
            }
        });
    },
    gotoUser: function () {
        this.data.sflag ? wx.navigateTo({
            url: "/pages/useredit/useredit"
        }) : wx.navigateTo({
            url: "/pages/login/login"
        });
    },
    gotoMlleft: function () {
        if (this.data.sflag) {
            var e = wx.getStorageSync("nksession") || [];
            console.log(e), 0 == e.length || null == e.nkphoto ? (wx.clearStorage(), this.setData({
                nksession: e,
                sflag: false
            })) : 1 != e.visualflg && wx.navigateTo({
                url: "/pages/index/lessonStatistics/lessonStatistics"
            });
        }
    },
    gotoInterecord: function () {
        this.data.sflag && (wx.getStorageSync("nksession").isspuser || false || wx.navigateTo({
            url: "/pages/index/interecord"
        }));
    }
});
