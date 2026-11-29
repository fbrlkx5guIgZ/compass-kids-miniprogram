const app = getApp();
Page({
    data: {
        lessonname: "当前课程",
        partname: "本次学习内容",
        currentIndex: 0,
        currentPart: null,
        nextPart: null
    },

    onLoad: function (options) {
        var lessoninfo = wx.getStorageSync("lessoninfo") || {};
        var parts = wx.getStorageSync("partList") || [];
        var index = Number(options.index);
        if (!Number.isInteger(index)) index = Number(options.lock);
        if (!Number.isInteger(index) || index < 0) index = 0;
        var currentPart = parts[index] || null;
        var nextPart = parts[index + 1] && Number(parts[index + 1].type) !== 7 ? parts[index + 1] : null;
        var state = app.getLessonState(app.getLessonKey(lessoninfo)) || {};
        this.setData({
            options: options,
            lessonname: options.lessonname || lessoninfo.lessonname || "当前课程",
            partname: currentPart && currentPart.title ? currentPart.title : "本次学习内容",
            currentIndex: index,
            currentPart: currentPart,
            nextPart: nextPart
            ,courseComplete: Number(options.lessontype) === 2 && app.isCourseComplete(Object.assign({}, lessoninfo, state))
        });
    },

    buildPartUrl: function (part, index) {
        var o = this.data.options || {};
        var common = "index=" + index + "&lessontype=" + (o.lessontype || "") + "&lessonno=" + (o.lessonno || "") + "&classtype=" + (o.classtype || "") + "&classlevel=" + (o.classlevel || "") + "&lessonid=" + (o.lessonid || "") + "&version=" + (o.version || "");
        if (!part) {
            if (this.data.courseComplete) return "/package/pages/prereviewend/prereviewend?lessonno=" + (o.lessonno || "") + "&lessontype=" + (o.lessontype || "") + "&lessonid=" + (o.lessonid || "");
            return "/package/pages/checkpointlist/checkpointlist?lessonno=" + (o.lessonno || "") + "&classtype=" + (o.classtype || "") + "&classlevel=" + (o.classlevel || "") + "&lessontype=" + (o.lessontype || "") + "&lessonid=" + (o.lessonid || "") + "&version=" + (o.version || "") + "&displayidx=" + (o.lessontype || 1);
        }
        if (part.type === 1) return "/package/pages/prerevideo/prerevideo?" + common + "&videourl=" + encodeURIComponent(part.url || "") + "&isfull=" + (part.isfull || "") + "&iscanprogress=" + (part.iscanprogress || "");
        if (part.type === 2) return "/package/pages/prereviewexam/prereviewexam?" + common + "&exam_id=" + (part.examid || "") + "&part_id=" + (part.partid || "");
        if (part.type === 3) return "/package/pages/listenbook/listenbook?" + common + "&bookid=" + (part.bookid || "") + "&srctype=" + (part.srctype || 0) + "&islesson=" + (part.islesson || 1);
        if (part.type === 4 || part.type === 5) return "/package/pages/recordbook/recordbook?" + common + "&bookid=" + (part.bookid || "");
        if (part.type === 6) return "/package/pages/talkbook/talkbook?" + common + "&bookid=" + (part.bookid || "");
        return "/package/pages/prereviewend/prereviewend?lessonno=" + (o.lessonno || "") + "&lessontype=" + (o.lessontype || "") + "&lessonid=" + (o.lessonid || "");
    },

    continueLearning: function () {
        if (!this.data.nextPart && !this.data.courseComplete) {
            var options = this.data.options || {};
            app.globalData.pendingCheckpointType = {
                lessonid: options.lessonid,
                lessontype: Number(options.lessontype) === 1 ? 2 : 1
            };
            wx.navigateBack({ delta: 1 });
            return;
        }
        wx.redirectTo({ url: this.buildPartUrl(this.data.nextPart, this.data.currentIndex + 1) });
    },

    retryPart: function () {
        wx.redirectTo({ url: this.buildPartUrl(this.data.currentPart, this.data.currentIndex) });
    },

    backToCourse: function () {
        wx.navigateBack({
            delta: 2,
            fail: function () {
                wx.switchTab({ url: "/pages/mylesson/mylesson" });
            }
        });
    }
});

