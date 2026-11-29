Page({
    data: {
        lessonname: "",
        lessontypeText: "本关",
        lessonno: "",
        lessontype: ""
    },

    onLoad: function (options) {
        var lessoninfo = wx.getStorageSync("lessoninfo") || {};
        var lessontype = String(options.lessontype || "");
        this.setData({
            lessonname: options.lessonname || lessoninfo.lessonname || "当前课程",
            lessonno: options.lessonno || lessoninfo.lessonno || "",
            lessontype: lessontype,
            lessontypeText: lessontype === "1" ? "基础关" : (lessontype === "2" ? "提升关" : "本关")
        });
    },

    backToCourse: function () {
        wx.navigateBack({
            delta: 2,
            fail: function () {
                wx.switchTab({ url: "/pages/mylesson/mylesson" });
            }
        });
    },

    onShareAppMessage: function () {
        return {
            title: this.data.lessonname + "已完成",
            path: "/package/pages/prereviewend/prereviewend?lessonno=" + this.data.lessonno + "&lessontype=" + this.data.lessontype
        };
    }
});

