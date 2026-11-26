const app = getApp()
Page({
    data: {
        addPrereviewLockAPI: "https://www.compass-kids.com/Vapp/Prereview/addPrereviewLock"
    },
    onLoad: function(e) {
        0 != e.videourl && 0 != e.lessontype || wx.navigateBack();
        var s = e.videourl, n = parseInt(e.index), o = e.lessontype, a = e.lessonno, t = e.classtype, i = e.classlevel, d = e.lessonid;
        this.setData({
            videourl: s,
            index: n,
            lessontype: o,
            lessonno: a,
            classtype: t,
            classlevel: i,
            lessonid: d
        });
    },
    onReady: function() {},
    onShow: function() {
        var e = this.data.lessonno, s = this.data.classtype, n = this.data.classlevel, o = this.data.lessonid, a = this.data.index + 1, t = this.data.lessontype, i = this.data.addPrereviewLockAPI;
        this.addPrereviewLock(o, e, s, n, t, a, i);
    },
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {},
    addPrereviewLock: function(e, s, n, o, a, t, i) {
        var d = app.globalData.token;
        app.request({
            url: i,
            data: {
                token: d,
                lessonno: s,
                lessonid: e,
                classtype: n,
                level: o,
                type: a,
                lock: t
            },
            success: function(e) {
                e.statusCode;
            }
        });
    }
});