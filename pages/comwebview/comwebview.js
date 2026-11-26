const app = getApp()
Page({
    data: {
        url: null
    },
    onLoad: function (t) {
        var a = this;
        wx.setNavigationBarTitle({
            title: t.title
        }), app.request({
            url: "https://www.compass-kids.com/Vapp/Index/getComWebViewUrl",
            data: {
                id: t.id
            },
            success: function (e) {
                200 == e.statusCode ? a.setData({
                    id: t.id,
                    url: e.data.url,
                    title: e.data.title,
                    cover: e.data.cover
                }) : wx.showToast({
                    title: "页面不存在。",
                    icon: "none"
                });
            }
        });
    },
    onReady: function () {},
    onShow: function () {},
    onHide: function () {},
    onUnload: function () {},
    onPullDownRefresh: function () {},
    onReachBottom: function () {},
    onShareAppMessage: function () {
        return {
            title: this.data.title,
            path: "/pages/comwebview?title=" + this.data.title + "&id=" + this.data.id,
            imageUrl: this.data.cover
        };
    }
});