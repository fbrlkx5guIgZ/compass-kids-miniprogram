const app = getApp()
Page({
    data: {
        searchKey: "",
        placeholder: "",
        page: 1,
        nomore: !1
    },
    onLoad: function(e) {
        var t = this;
        e.placeholder && this.setData({
            placeholder: e.placeholder
        });
        var a = app.globalData.token || null;
        a ? (this.setData({
            token: a.userid
        }), app.request({
            url: "https://api.example.com/Vapp/VideoLibrary/getVideoLibrarySelector",
            success: function(e) {
                var a = e.data.freearray;
                wx.setStorageSync("freeInfo", a), t.setData({
                    freeInfo: a
                });
            }
        }), this.getVideoList()) : wx.navigateTo({
            
        });
    },
    onReady: function() {},
    onShow: function() {},
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {
        var e = this;
        if (this.data.nomore) wx.showToast({
            title: "没有更多了……",
            icon: "none",
            duration: 3e3
        }); else {
            var t = this.data.page, a = this.data.searchKey, i = app.globalData.token, o = this.data.videolist;
            t += 1, wx.showLoading({
                title: "加载中……",
                mask: !0
            }), app.request({
                url: "https://api.example.com/Vapp/VideoLibrary/searchVideoList",
                data: {
                    searchKey: a,
                    token: i,
                    page: t
                },
                success: function(a) {
                    if (wx.hideLoading(), 200 == a.statusCode) {
                        var i = a.data.videolist;
                        o = o.concat(i), e.setData({
                            videolist: o,
                            page: t
                        });
                    } else wx.showToast({
                        title: "没有更多了……",
                        icon: "none",
                        duration: 3e3
                    }), e.setData({
                        nomore: !0
                    });
                },
                fail: function() {
                    wx.hideLoading();
                }
            });
        }
    },
    onShareAppMessage: function() {
        return {
            title: "动画图书馆"
        };
    },
    gotodetail: function(e) {
        var t = e.currentTarget.dataset.index, a = this.data.videolist[t].id;
        wx.navigateTo({
            url: "/pages/intemalldetail?pid=" + a
        });
    },
    getVideoList: function() {
        var e = this, t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "", a = app.globalData.token, i = this.data.page;
        app.request({
            url: "https://api.example.com/Vapp/VideoLibrary/searchVideoList",
            data: {
                searchKey: t,
                token: a,
                page: i
            },
            success: function(t) {
                if (200 == t.statusCode) {
                    var a = t.data.videolist;
                    e.setData({
                        videolist: a
                    });
                }
            }
        });
    },
    searchVodeoList: function() {
        var e = this.data.searchKey;
        e || (e = this.data.placeholder), this.getVideoList(e);
    },
    inputSearch: function(e) {
        this.setData({
            searchKey: e.detail.value
        });
    },
    emptySearch: function() {
        wx.navigateBack();
    }
});



