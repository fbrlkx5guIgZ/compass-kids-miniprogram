var e = require("../../utils/qiniuUploader.js");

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
        showBindUser: true
    },
    onShow: function() {
        var s = this;
        wx.checkSession({
            success: function(e) {
                console.log(e);
                var a = wx.getStorageSync("nksession") || [];
                console.log(a), 0 == a.length || null == a.nkphoto ? (wx.clearStorage(), s.setData({
                    nksession: a,
                    sflag: false
                })) : wx.request({
                    url: s.data.refreshUserAPI,
                    data: {
                        userid: a.nkuserid,
                        sessionid: a.nksessionid
                    },
                    success: function(e) {
                        console.log("服务器返回data：" + e.data), a.nkuserstatus = e.data.userstatus, a.nkuserenname = e.data.enname, 
                        a.nkuserage = e.data.age, a.nklevel = e.data.level, a.nkccid = e.data.ccid, a.nkclassid = e.data.classid, 
                        a.nkclassadmin = e.data.classadmin, a.nkphoto = e.data.photo, a.nknickname = e.data.nickname, 
                        a.mlleft = e.data.mlleft, a.nklevel_str = e.data.level_str, a.integral = e.data.integral ? e.data.integral : 0, 
                        a.havereset = !!e.data.havereset && e.data.havereset, a.isspuser = !!e.data.isspuser && e.data.isspuser, 
                        a.visualflg = e.data.visualflg;
                        var t = e.data.pages;
                        e.data.zread_userid && wx.setStorage({
                            key: "zread_userid",
                            data: e.data.zread_userid
                        }), wx.setStorage({
                            key: "nksession",
                            data: a
                        }), s.setData({
                            nksession: a,
                            pages: t,
                            sflag: true
                        });
                    }
                });
            },
            fail: function(e) {
                wx.clearStorage(), s.setData({
                    nksession: {},
                    sflag: false
                });
            }
        }), wx.setNavigationBarTitle({
            title: "我的"
        }), e.init({
            region: "ECN",
            uptokenURL: "/Api/Qiniu/getUploadTokenNkImg",
            domain: "https://resources.example.com",
            shouldUseQiniuFileName: true
        });
    },
    getUserInfo: function(e) {
        console.log(e), app.globalData.userInfo = e.detail, this.setData({
            userInfo: e.detail,
            hasUserInfo: true
        });
    },
    editUser: function(e) {
        wx.navigateTo({
            url: "/pages/index/useredit"
        });
    },
    onShareAppMessage: function(e) {
        return {
            title: "Compass Kids-个人中心",
            path: "/pages/index/my",
            success: function(e) {},
            fail: function(e) {}
        };
    },
    gotoUserEdit: function() {
        var s = this;
        wx.chooseImage({
            count: 1,
            sizeType: [ "original", "compressed" ],
            sourceType: [ "album", "camera" ],
            success: function(a) {
                wx.showLoading({
                    title: "上传中...",
                    mask: true
                });
                var t = a.tempFilePaths[0];
                console.log(t), e.upload(t, function(e) {
                    console.log("七牛云上传成功，视频地址：" + e.fileUrl);
                    var a = e.fileUrl;
                    s.editUserImg(a);
                }, function(e) {
                    wx.hideLoading();
                }, null, function(e) {
                    console.log("上传进度", e.progress), console.log("已经上传的数据长度", e.totalBytesSent), console.log("预期需要上传的数据总长度", e.totalBytesExpectedToSend);
                }, function(e) {
                    return s.setData({
                        cancelTask: e
                    });
                });
            }
        });
    },
    editUserImg: function(e) {
        var s = this, a = wx.getStorageSync("nksession").nkuserid, t = this.data.nksession;
        wx.request({
            url: "/Vapp/User/editUserImg",
            data: {
                id: a,
                url: e
            },
            success: function(a) {
                wx.hideLoading(), 200 == a.data.code ? (t.nkphoto = e, s.setData({
                    nksession: t
                })) : wx.showToast({
                    icon: "fail",
                    title: "上传失败"
                });
            },
            fail: function() {
                wx.hideLoading();
            }
        });
    },
    gotoUser: function() {
        this.data.sflag ? wx.navigateTo({
            url: "/pages/index/useredit"
        }) : wx.navigateTo({
            url: "/pages/home/authenticater/index"
        });
    },
    gotoMlleft: function() {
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
    gotoInterecord: function() {
        this.data.sflag && (wx.getStorageSync("nksession").isspuser || false || wx.navigateTo({
            url: "/pages/index/interecord"
        }));
    }
});





