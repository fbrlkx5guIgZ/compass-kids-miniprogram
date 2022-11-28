const app = getApp()

Page({
    data: {
        navimgurl: "/static/header.jpg",
        getRlTagApi: "https://api.example.com/Vapp/User/getRlTagAction",
        getRlDataApi: "https://api.example.com/Vapp/User/getRlWeekendDataAction",
        getRlListApi: "https://api.example.com/Vapp/User/getRlDailyAction",
        reserveRlApi: "https://api.example.com/Vapp/User/reserveRlAction",
        cancelRlApi: "https://api.example.com/Vapp/User/cancelRlAction",
        rllist: !1,
        session: !1,
        hidreserveflag: !0,
        hidcancelflag: !0,
        rdindex: 0,
        rdtindex: 0,
        reserveday: "",
        reservetime: "",
        reservewday: "",
        beforePage: !0,
        isLoading: !1,
        showreadclassnotice: !1
    },
    onLoad: function() {
        var t = this;
        getCurrentPages().length < 2 && this.setData({
            beforePage: !1
        }), wx.checkSession({
            success: function(e) {
                console.log(e);
                var a = app.globalData.token || [];
                if (console.log(a), 0 == a.length) wx.redirectTo({
                    
                }); else {
                    t.setData({
                        session: a
                    });
                    var s = t.data.session.level;
                    null == s && (s = 0), app.request({
                        url: t.data.getRlTagApi,
                        success: function(e) {
                            console.log("rltag：" + e.data.rltag), 1 == e.data.rltag ? wx.redirectTo({
                                url: "/pages/dlreserve/dlreserve"
                            }) : (wx.showLoading({
                                title: "加载中……"
                            }), app.request({
                                url: t.data.getRlDataApi,
                                data: {
                                    token: t.data.uid,
                                    level: s,
                                    day: 1
                                },
                                success: function(e) {
                                    wx.hideLoading(), console.log("服务器返回status：" + e.statusCode), console.log("服务器返回rllist：" + e.data.rllist), 
                                    t.setData({
                                        rllist: e.data.rllist
                                    });
                                }
                            }));
                        }
                    });
                }
            },
            fail: function(t) {
                wx.clearStorage(), wx.redirectTo({
                    
                });
            }
        }), wx.setNavigationBarTitle({
            title: "周末拓展课"
        });
    },
    gotocentertap: function() {
        wx.switchTab({
            url: "/pages/center/center"
        });
    },
    dctivetap: function(t) {
        var e = t.currentTarget.dataset.index, a = (t.currentTarget.dataset.day, this.data.rllist);
        this.setData({
            isLoading: !0
        });
        for (var s = 0, i = a.length; s < i; s++) a[s].dactive = s == e;
        this.setData({
            rllist: a
        });
    },
    activetap: function(t) {
        var e = t.currentTarget.dataset.dtindex;
        console.log(e);
        for (var a = this.data.rllist, s = a.tcnt_list, i = 0, r = s.length; i < r; i++) s[i].tactive = i == e;
        a.tcnt_list = s, this.setData({
            rllist: a
        });
    },
    reserverltap: function(t) {
        var e = t.currentTarget.dataset.dindex, a = t.currentTarget.dataset.dtindex, s = t.currentTarget.dataset.twid, i = this.data.rllist, r = i[e].rldata.tcnt_list, n = i[e].ftday, d = i[e].twday, o = r[a].dtime, l = r[a].fullflag, c = r[a].reserveflag;
        1 != l && 1 != c && (this.setData({
            twid: s,
            rdindex: e,
            rdtindex: a,
            reserveday: n,
            reservetime: o,
            reservewday: d
        }), this.setData({
            hidreserveflag: !1
        }));
    },
    cancelrltap: function(t) {
        var e = t.currentTarget.dataset.dindex, a = t.currentTarget.dataset.dtindex, s = t.currentTarget.dataset.twid, i = this.data.rllist, r = i[e].rldata.tcnt_list, n = i[e].ftday, d = i[e].twday, o = r[a].dtime;
        this.setData({
            twid: s,
            rdindex: e,
            rdtindex: a,
            reserveday: n,
            reservetime: o,
            reservewday: d
        }), this.setData({
            hidcancelflag: !1
        });
    },
    cancelClassAction: function(t) {
        var e = this, a = this.data.rdindex, s = this.data.rllist, i = s[a].rldata.tcnt_list, r = this.data.reserveday, n = this.data.reservetime;
        this.setData({
            hidcancelflag: !0
        }), app.request({
            url: this.data.cancelRlApi,
            data: {
                token:app.globalData.token,
                token: this.data.uid,
                tday: r,
                ttime: n
            },
            success: function(t) {
                switch (console.log("服务器返回status：" + t.statusCode), t.statusCode) {
                  case "0":
                    wx.showToast({
                        title: "取消成功。",
                        icon: "none"
                    }), i[e.data.rdtindex].reserveflag = !1, s[a].rldata.tcnt_list = i, s[e.data.twid - 6].reserveflag = !1, 
                    e.setData({
                        rllist: s
                    });
                    break;

                  case "1":
                  case "2":
                    wx.showToast({
                        title: "取消失败，登录过期。",
                        icon: "none"
                    }), wx.removeStorageSync("session"), wx.removeStorageSync("zread_userid"), wx.redirectTo({
                        
                    });
                    break;

                  default:
                    wx.showToast({
                        title: "取消失败，其它错误。",
                        icon: "none"
                    });
                }
            }
        });
    },
    reserveClassAction: function(t) {
        var e = this;
        wx.showLoading({
            title: "处理中……"
        });
        var a = this.data.rdindex, s = this.data.rllist, i = s[a].rldata.tcnt_list, r = this.data.reserveday, n = this.data.reservetime;
        this.setData({
            hidreserveflag: !0,
            isLoading: !0
        }), app.request({
            url: this.data.reserveRlApi,
            data: {
                token:app.globalData.token,
                token: this.data.uid,
                tday: r,
                ttime: n
            },
            success: function(t) {
                switch (wx.hideLoading(), console.log("服务器返回status：" + t.statusCode), t.statusCode) {
                  case "0":
                    wx.showToast({
                        title: "预约成功。",
                        icon: "none"
                    }), i[e.data.rdtindex].reserveflag = !0, s[a].rldata.tcnt_list = i, s[e.data.twid - 6].reserveflag = !0, 
                    e.setData({
                        rllist: s
                    });
                    break;

                  case "1":
                    wx.showToast({
                        title: "剩余课时不足。",
                        icon: "none"
                    });
                    break;

                  case "2":
                    wx.showToast({
                        title: "登录过期，请重新登录。",
                        icon: "none"
                    }), wx.removeStorageSync("session"), wx.removeStorageSync("zread_userid"), wx.redirectTo({
                        
                    });
                    break;

                  case "3":
                    wx.showToast({
                        title: "您的阅读课预约暂未开通\r\n请参考下方预约规则。",
                        icon: "none"
                    });
                    break;

                  case "4":
                    wx.showToast({
                        title: "您本周已预约过阅读课。",
                        icon: "none"
                    });
                    break;

                  case "5":
                    wx.showToast({
                        title: "当前时间已约满\r\n请选择其他时间预约。",
                        icon: "none"
                    });
                    break;

                  default:
                    wx.showToast({
                        title: "预约失败，其它错误。",
                        icon: "none"
                    });
                }
                e.setData({
                    isLoading: !1
                });
            }
        });
    },
    cancelReserveAction: function(t) {
        this.setData({
            hidreserveflag: !0
        }), this.setData({
            hidcancelflag: !0
        });
    },
    onShareAppMessage: function(t) {
        return {
            title: "周末拓展课预约",
            path: "/pages/rlreserve/rlreserve",
            success: function(t) {},
            fail: function(t) {}
        };
    },
    showReadClassNotice: function() {
        var t = this.data.showreadclassnotice;
        this.setData({
            showreadclassnotice: !t
        });
    }
});


