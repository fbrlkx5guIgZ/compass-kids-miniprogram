const app = getApp()
Page({
    data: {
        navimgurl: "/static/header.jpg",
        steamimg: "https://api.example.com/uploads/vapp/steam/steam",
        steamsel: "https://api.example.com/uploads/vapp/steam/steamsel.png",
        steamInitApi: "https://api.example.com/Vapp/Steam/steamInitAction",
        steamChgApi: "https://api.example.com/Vapp/Steam/steamChgAction",
        steamdata: {},
        uinfo: {},
        session: {},
        sflag: !1,
        vdate: 0
    },
    onLoad: function(t) {
        var a = this;
        wx.getSystemInfo({
            success: function(t) {
                t.SDKVersion < "1.6.0" && wx.showModal({
                    title: "tips",
                    content: "您的版本太低，请升级微信"
                });
            }
        });
        var e = getCurrentPages();
        console.log(e.length), e.length < 2 && this.setData({
            beforePage: !1
        }), wx.checkSession({
            success: function(t) {
                console.log(t);
                var e = app.globalData.token || [];
                if (console.log(e), 0 == e.length) wx.redirectTo({
                    
                }); else {
                    a.setData({
                        session: e
                    });
                    var s = a.data.session.level;
                    null == s && (s = 0), console.log(s), app.request({
                        url: a.data.steamInitApi,
                        data: {
                            token: a.data.uid,
                            level: s
                        },
                        success: function(t) {
                            console.log("服务器返回status：" + t.statusCode), console.log("服务器返回data：" + t.data.data), 
                            a.setData({
                                steamdata: t.data.sinfo,
                                uinfo: t.data.uinfo,
                                sflag: !0
                            });
                        }
                    });
                }
            },
            fail: function(t) {
                wx.clearStorage(), wx.redirectTo({
                    
                });
            }
        });
        var s = new Date().getTime();
        this.setData({
            vdate: s
        });
    },
    sellessontime: function(t) {
        var a = this, e = t.currentTarget.dataset.idx, s = t.currentTarget.dataset.left, o = t.currentTarget.dataset.optdate, n = t.currentTarget.dataset.starttime;
        console.log(s), console.log(o), console.log(n), s <= 0 ? wx.showToast({
            title: "该时间已经选满。",
            icon: "none",
            duration: 1e3
        }) : 1 != this.data.steamdata[e].selflg && app.request({
            url: this.data.steamChgApi,
            data: {
                token: this.data.uid,
                optdate: o,
                starttime: n
            },
            success: function(t) {
                switch (console.log("服务器返回status：" + t.statusCode), console.log("服务器返回data：" + t.data.data), 
                t.statusCode) {
                  case -1:
                    break;

                  case 0:
                    wx.showToast({
                        title: "选课成功。\r\n每周按时来上STEAM课吧。",
                        icon: "none",
                        duration: 2e3
                    });
                    for (var s = a.data.steamdata, o = 0; o < s.length; o++) s[o].selflg = o == e ? 1 : 0;
                    a.setData({
                        steamdata: s
                    });
                    break;

                  case 1:
                    wx.showToast({
                        title: "主修课课时为零，\r\n不可以选课哦。",
                        icon: "none",
                        duration: 2e3
                    });
                    break;

                  case 2:
                    wx.showToast({
                        title: "用户信息不存在，\r\n请重新登陆。",
                        icon: "none",
                        duration: 2e3
                    });
                    break;

                  case 3:
                    wx.showToast({
                        title: "该时段已满员。",
                        icon: "none",
                        duration: 2e3
                    });
                    break;

                  case 9:
                    wx.showToast({
                        title: "参数不正。",
                        icon: "none",
                        duration: 2e3
                    });
                    break;

                  default:
                    wx.showToast({
                        title: "其他错误。",
                        icon: "none",
                        duration: 2e3
                    });
                }
            }
        });
    }
});


