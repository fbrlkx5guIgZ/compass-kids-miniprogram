var e = require("../../@babel/runtime/helpers/defineProperty"), t = require("../../@babel/runtime/helpers/slicedToArray"), i = require("../../@babel/runtime/helpers/objectSpread2");

function a(e) {
    return new Promise(function(t, i) {
        wx.getImageInfo({
            src: e,
            success: t,
            fail: i
        });
    });
}

var s, n = (s = wx.getSystemInfoSync().windowWidth, function(e) {
    return s / 750 * e;
});

function l(e, t) {
    return new Promise(function(a, s) {
        wx.canvasToTempFilePath(i(i({}, e), {}, {
            success: a,
            fail: s
        }), t);
    });
}

Component({
    properties: {
        visible: {
            type: Boolean,
            value: !1,
            observer: function(e) {
                e && !this.beginDraw && (this.draw(), this.beginDraw = !0);
            }
        },
        userInfo: {
            type: Object,
            value: !1
        }
    },
    data: {
        beginDraw: !1,
        isDraw: !1,
        canvasWidth: 843,
        canvasHeight: 1500,
        bgimgs: [ "/static/image/bgtest0.jpg", "/static/image/bgtest1.jpg", "/static/image/bgtest2.jpg", "/static/image/bgtest3.jpg" ],
        bgindex: 0,
        bgindex_show: 0,
        imageFile: [],
        imageshare: [],
        responsiveScale: 1
    },
    lifetimes: {
        ready: function() {
            var e = wx.getSystemInfoSync(), t = e.windowWidth, i = e.windowHeight / (t / 375 * 603);
            i < 1 && this.setData({
                responsiveScale: i
            });
        }
    },
    methods: {
        handleClose: function() {
            this.triggerEvent("close");
        },
        handleSave: function() {
            var e = this.data.imageshare, t = this.data.bgindex;
            e[t] ? wx.previewImage({
                urls: [ e[t] ]
            }) : this.drawCode();
        },
        selectBg: function(e) {
            var t = e.currentTarget.dataset.index;
            t != this.data.bgindex && (this.setData({
                bgindex: t
            }), this.draw());
        },
        bgchange: function(e) {
            var t = e.detail.current;
            t != this.data.bgindex && (this.setData({
                bgindex: t
            }), this.draw());
        },
        drawCode: function() {
            var i = this;
            wx.showLoading({
                title: "图片生成中……"
            });
            var s = this.data.userInfo.codeUrl, r = this.data, o = r.canvasWidth, g = r.canvasHeight, c = a(s), h = this.data.bgindex, d = this.data.imageFile[h];
            Promise.all([ c ]).then(function(a) {
                var s = t(a, 1)[0], r = wx.createCanvasContext("share", i), c = n(2 * o), f = n(2 * g);
                if (r.drawImage(d, 0, 0, c, f), 0 == h) {
                    var x = n(300), w = n(2260);
                    r.drawImage(s.path, n(1e3), w, 2 * x, 2 * x);
                } else if (2 == h) {
                    x = n(200), w = n(2500);
                    r.drawImage(s.path, n(1200), w, 2 * x, 2 * x);
                } else {
                    x = n(200), w = n(1700);
                    r.drawImage(s.path, n(840), w, 2 * x, 2 * x);
                }
                r.stroke(), r.draw(!1, function() {
                    l({
                        canvasId: "share"
                    }, i).then(function(t) {
                        var a = t.tempFilePath;
                        console.log(666666), i.setData(e({}, "imageshare[" + h + "]", a)), wx.previewImage({
                            urls: [ a ]
                        });
                    }).catch(function(e) {
                        console.log(e);
                    });
                }), wx.hideLoading(), i.setData({
                    isDraw: !0
                });
            }).catch(function(e) {
                console.log(e), wx.hideLoading(), i.setData({
                    beginDraw: !1
                });
            });
        },
        draw: function() {
            var i = this, s = this.data, r = s.userInfo, o = s.canvasWidth, g = s.canvasHeight, c = r.avatarUrl, h = r.nickName, d = this.data.bgindex, f = this.data.bgimgs[d], x = a(c);
            this.data.imageFile[d] ? this.setData({
                bgindex_show: d
            }) : Promise.all([ x ]).then(function(a) {
                var s = t(a, 1)[0], r = wx.createCanvasContext("share", i), c = n(2 * o), x = n(2 * g);
                if (r.drawImage(f, 0, 0, c, x), 0 != d) {
                    if (r.save(), r.beginPath(), 2 == d) {
                        var w = n(100), u = n(2660);
                        r.arc(w + n(176), w + u, w, 0, 2 * Math.PI, !1), r.clip(), r.drawImage(s.path, n(176), u, 2 * w, 2 * w);
                    } else {
                        w = n(100), u = n(940);
                        r.arc(w + n(280), w + u, w, 0, 2 * Math.PI, !1), r.clip(), r.drawImage(s.path, n(280), u, 2 * w, 2 * w);
                    }
                    r.restore(), 2 == d ? (r.setFontSize(n(60)), r.setTextAlign("center"), r.setFillStyle("#555"), 
                    r.fillText(h, c / 2 - n(260), u + n(120)), r.setFontSize(n(70)), r.setTextAlign("left"), 
                    r.setFillStyle("#555"), r.fillText("固定欧美外教", n(176), n(2200)), r.setFontSize(n(70)), 
                    r.setTextAlign("left"), r.setFillStyle("#555"), r.fillText("引进美国CCSS课程标准", n(176), n(2300)), 
                    r.setFontSize(n(70)), r.setTextAlign("left"), r.setFillStyle("#555"), r.fillText("母语式学习路线", n(176), n(2400)), 
                    r.setFontSize(n(40)), r.setTextAlign("left"), r.setFillStyle("#555"), r.fillText("长按识别二维码", n(920), n(2960)), 
                    r.setFontSize(n(40)), r.setTextAlign("left"), r.setFillStyle("#555"), r.fillText("领取价值288元试听课", n(1260), n(2960))) : (r.setFontSize(n(60)), 
                    r.setTextAlign("center"), r.setFillStyle("#555"), r.fillText(h, c / 2 - n(160), u + n(120)), 
                    r.setFontSize(n(70)), r.setTextAlign("left"), r.setFillStyle("#555"), r.fillText("固定欧美外教", n(240), u + n(400)), 
                    r.setFontSize(n(70)), r.setTextAlign("left"), r.setFillStyle("#555"), r.fillText("引进美国CCSS课程标准", n(240), u + n(500)), 
                    r.setFontSize(n(70)), r.setTextAlign("left"), r.setFillStyle("#555"), r.fillText("母语式学习路线", n(240), u + n(600)), 
                    r.setFontSize(n(50)), r.setTextAlign("left"), r.setFillStyle("#555"), r.fillText("长按识别二维码", n(240), u + n(1e3)), 
                    r.setFontSize(n(50)), r.setTextAlign("left"), r.setFillStyle("#555"), r.fillText("领取价值288元试听课", n(240), u + n(1100)));
                }
                r.stroke(), r.draw(!1, function() {
                    l({
                        canvasId: "share"
                    }, i).then(function(t) {
                        var a, s = t.tempFilePath;
                        return i.setData((e(a = {}, "imageFile[" + d + "]", s), e(a, "bgindex_show", d), 
                        a));
                    });
                }), i.setData({
                    isDraw: !0
                });
            }).catch(function() {
                i.setData({
                    beginDraw: !1
                });
            });
        }
    }
});

