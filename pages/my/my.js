var e = require("../../utils/qiniuUploader.js");

const app = getApp()
Page({
    data: {
        getRlTagApi: "https://www.compass-kids.com/Vapp/User/getRlTagAction",
        userBindAPI: "https://www.compass-kids.com/Vapp/User/userBindAction",
        refreshUserAPI: "https://www.compass-kids.com/Vapp/User/refreshUserAction",
        navimgurl: "https://www.compass-kids.com/huiben/material/vapp/videobg.jpg",
        studentsAPI: app.url("/api/students"),
        userInfo: {},
        hasUserInfo: !1,
        admin: false,
        sflag: !1,
        pages: [],
        showBindUser: !0,
        isDelete: false,
        nameToDelete: "",
        showStudentTools: false,
    },
    onLoad() {
        if (app.globalData.admin) {
            this.setData({
                admin: true,
                showStudentTools: wx.getAccountInfoSync().miniProgram.envVersion === "develop"
            })
        }
    },
    onShow: function () {
        // debugger
        if (app.globalData.token) {
            // debugger
            this.setData({
                username: "Compass Kids",

                sflag: true
            })
        } else {
            this.setData({
                username: null,
                sflag: false
            })
        }
        var s = this;
        // wx.checkSession({
        //     success: function (e) {
        //         console.log(e);
        //         var a = app.globalData.token || [];
        //         console.log(a), 0 == a.length || null == a.photo ? (wx.clearStorage(), s.setData({
        //             session: a,
        //             sflag: !1
        //         })) : app.request({
        //             url: s.data.refreshUserAPI,
        //             data: {
        //                 token: a.userid,
        //                 token: app.globalData.token
        //             },
        //             success: function (e) {
        //                 console.log("服务器返回data：" + e.data), a.userstatus = e.data.userstatus, a.userenname = e.data.enname,
        //                     a.userage = e.data.age, a.level = e.data.level, a.ccid = e.data.ccid, a.classid = e.data.classid,
        //                     a.classadmin = e.data.classadmin, a.photo = e.data.photo, a.nickname = e.data.nickname,
        //                     a.mlleft = e.data.mlleft, a.level_str = e.data.level_str, a.integral = e.data.integral ? e.data.integral : 0,
        //                     a.havereset = !!e.data.havereset && e.data.havereset, a.isspuser = !!e.data.isspuser && e.data.isspuser,
        //                     a.visualflg = e.data.visualflg;
        //                 var t = e.data.pages;
        //                 e.data.zread_userid && wx.setStorage({
        //                     key: "zread_userid",
        //                     data: e.data.zread_userid
        //                 }), wx.setStorage({
        //                     key: "session",
        //                     data: a
        //                 }), s.setData({
        //                     session: a,
        //                     pages: t,
        //                     sflag: !0
        //                 });
        //             }
        //         });
        //     },
        //     fail: function (e) {
        //         wx.clearStorage(), s.setData({
        //             session: {},
        //             sflag: !1
        //         });
        //     }
        // })
        wx.setNavigationBarTitle({
            title: "我的"
        }), e.init({
            region: "ECN",
            uptokenURL: "https://www.compass-kids.com/Api/Qiniu/getUploadTokenNkImg",
            domain: "https://img.nicekid.com",
            shouldUseQiniuFileName: !0
        });
    },
    getUserInfo: function (e) {
        console.log(e), app.globalData.userInfo = e.detail, this.setData({
            userInfo: e.detail,
            hasUserInfo: !0
        });
    },
    editUser: function (e) {
        wx.navigateTo({
            url: "/pages/useredit/useredit"
        });
    },
    onShareAppMessage: function (e) {
        return {
            title: "Compass Kids-个人中心",
            path: "/pages/my/my",
            success: function (e) { },
            fail: function (e) { }
        };
    },
    gotoUserEdit: function () {
        var s = this;
        wx.chooseImage({
            count: 1,
            sizeType: ["original", "compressed"],
            sourceType: ["album", "camera"],
            success: function (a) {
                wx.showLoading({
                    title: "上传中……",
                    mask: !0
                });
                var t = a.tempFilePaths[0];
                console.log(t), e.upload(t, function (e) {
                    console.log("七牛云上传成功，视频地址：" + e.fileUrl);
                    var a = e.fileUrl;
                    s.editUserImg(a);
                }, function (e) {
                    wx.hideLoading();
                }, null, function (e) {
                    console.log("上传进度", e.progress), console.log("已经上传的数据长度", e.totalBytesSent), console.log("预期需要上传的数据总长度", e.totalBytesExpectedToSend);
                }, function (e) {
                    return s.setData({
                        cancelTask: e
                    });
                });
            }
        });
    },
    editUserImg: function (e) {
        var s = this,
            a = app.globalData.token,
            t = this.data.session;
        app.request({
            url: "https://www.compass-kids.com/Vapp/User/editUserImg",
            data: {
                id: a,
                url: e
            },
            success: function (a) {
                wx.hideLoading(), 200 == a.statusCode ? (t.photo = e, s.setData({
                    session: t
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
        // debugger
        app.globalData.token ? wx.navigateTo({
            url: "/pages/useredit/useredit"
        }) : wx.navigateTo({
            url: '/pages/login/login'
        });
    },
    gotoMlleft: function () {
        if (this.data.sflag) {
            var e = app.globalData.token || [];
            console.log(e), 0 == e.length || null == e.photo ? (wx.clearStorage(), this.setData({
                session: e,
                sflag: !1
            })) : 1 != e.visualflg && wx.navigateTo({
                url: "/pages/lessonStatistics/lessonStatistics"
            });
        }
    },
    gotoInterecord: function () {
        this.data.sflag && (app.globalData.token || !1 || wx.navigateTo({
            url: "/pages/interecord/interecord"
        }));
    },
    onAdd() {

    },
    onDelete() {
        this.setData({
            isDelete: true
        });
    },
    closeDelete: function () {
        this.setData({
            isDelete: false,
            nameToDelete: ""
        });
    },
    stopPropagation: function () {
    },
    confirmDelete: function () {
        const that = this;
        const name = that.data.nameToDelete.trim();
        if (!name) {
            wx.showToast({
                title: "请输入学员姓名",
                icon: "none"
            });
            return;
        }
        wx.showLoading({
            title: "查询中",
            mask: true
        });
        app.request({
            url: that.data.studentsAPI,
            data: {
                keyword: name,
                page: 1,
                pageSize: 100
            },
            success: function (res) {
                if (res.statusCode !== 200 || res.data.code !== 0) {
                    wx.hideLoading();
                    wx.showToast({
                        title: res.data.message || "查询失败",
                        icon: "none"
                    });
                    return;
                }
                const matches = res.data.data.items.filter(function (student) {
                    return !student.isAdmin && student.name === name;
                });
                if (matches.length !== 1) {
                    wx.hideLoading();
                    wx.showToast({
                        title: matches.length ? "存在同名学员，无法删除" : "未找到该学员",
                        icon: "none"
                    });
                    return;
                }
                app.request({
                    url: that.data.studentsAPI + "/" + matches[0].id,
                    method: "DELETE",
                    data: {
                        confirmName: name
                    },
                    success: function (deleteRes) {
                        wx.hideLoading();
                        if (deleteRes.statusCode !== 200 || deleteRes.data.code !== 0) {
                            wx.showToast({
                                title: deleteRes.data.message || "删除失败",
                                icon: "none"
                            });
                            return;
                        }
                        wx.showToast({
                            title: "删除成功",
                            icon: "success"
                        });
                        that.closeDelete();
                    },
                    fail: function () {
                        wx.hideLoading();
                        wx.showToast({
                            title: "网络请求失败",
                            icon: "none"
                        });
                    }
                });
            },
            fail: function () {
                wx.hideLoading();
                wx.showToast({
                    title: "网络请求失败",
                    icon: "none"
                });
            }
        });
    },
    cancelDelete: function () {
        this.closeDelete();
    },
});
