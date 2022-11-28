const app = getApp()
Page({
    data: {
        feedbackUrl: "https://api.example.com/Mobel/feedback/index",
        classid: "",
        lessonid: "",
        tid: "",
        token: "",
        loadflag: !1
    },
    onLoad: function(e) {
        console.log(e), this.setData({
            classid: e.classid,
            lessonid: e.lessonid,
            tid: e.tid,
            token: e.userid
        }), this.setData({
            loadflag: !0
        });
    },
    onShareAppMessage: function(e) {
        return {
            title: "Compass Kids",
            path: "/pages/center/center",
            success: function(e) {},
            fail: function(e) {}
        };
    }
});

