var e = require("../../@babel/runtime/helpers/slicedToArray"), t = require("../../@babel/runtime/helpers/objectSpread2");

function a(e) {
    return new Promise(function(t, a) {
        wx.getImageInfo({
            src: e,
            success: t,
            fail: a
        });
    });
}

var n, i = (n = wx.getSystemInfoSync().windowWidth, function(e) {
    return n / 750 * e;
});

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
        imageFile: "",
        responsiveScale: 1
    },
    lifetimes: {
        ready: function() {
            var e = wx.getSystemInfoSync(), t = e.windowWidth, a = e.windowHeight / (t / 375 * 603);
            a < 1 && this.setData({
                responsiveScale: a
            });
        }
    },
    methods: {
        handleClose: function() {
            this.triggerEvent("close");
        },
        handleSave: function() {
            var e, a = this.data.imageFile;
            a && (e = {
                filePath: a
            }, new Promise(function(a, n) {
                wx.saveImageToPhotosAlbum(t(t({}, e), {}, {
                    success: a,
                    fail: n
                }));
            })).then(function() {
                wx.showToast({
                    icon: "none",
                    title: "分享图片已保存至相册",
                    duration: 2e3
                });
            });
        },
        draw: function() {
            var n = this;
            wx.showLoading();
            var s = this.data, r = s.userInfo, o = s.canvasWidth, l = s.canvasHeight, c = r.avatarUrl, h = r.nickName, w = r.total, u = r.percent, d = r.cover, f = r.lessonname, g = r.codeUrl, v = a(c), m = a("https://www.compass-kids.com/huiben/material/learcard_back.png"), x = a(d), p = a(g);
            Promise.all([ v, m, x, p ]).then(function(a) {
                var s = e(a, 4), r = s[0], c = s[1], d = s[2], g = s[3], v = wx.createCanvasContext("share", n), m = i(2 * o), x = i(2 * l), p = i(220), b = i(380);
                v.drawImage(r.path, m / 2 - p, b, 2 * p, 2 * p), v.drawImage(c.path, 0, 0, m, x);
                var S = i(320), F = i(1300);
                v.drawImage(d.path, m / 2 - S - i(300), F, 2 * S, 2 * S);
                i(320);
                var T = i(2240);
                v.drawImage(g.path, m / 2 + i(140), T, 2 * S, 2 * S), v.setFontSize(i(60)), v.setTextAlign("center"), 
                v.setFillStyle("#000"), v.fillText(f, m / 2 + i(400), F + i(400)), v.setFontSize(i(120)), 
                v.setTextAlign("center"), v.setFillStyle("#000"), v.fillText(h, m / 2, b + i(580)), 
                v.setFontSize(i(130)), v.setTextAlign("center"), v.setFillStyle("#000"), v.fillText(w, m / 2 - i(440), b + i(820)), 
                v.setFontSize(i(130)), v.setTextAlign("center"), v.setFillStyle("#000"), v.fillText(u + "%", m / 2 + i(180), b + i(820)), 
                v.stroke(), v.draw(!1, function() {
                    var e, a;
                    (e = {
                        canvasId: "share"
                    }, a = n, new Promise(function(n, i) {
                        wx.canvasToTempFilePath(t(t({}, e), {}, {
                            success: n,
                            fail: i
                        }), a);
                    })).then(function(e) {
                        var t = e.tempFilePath;
                        return n.setData({
                            imageFile: t
                        });
                    });
                }), wx.hideLoading(), n.setData({
                    isDraw: !0
                });
            }).catch(function() {
                n.setData({
                    beginDraw: !1
                }), wx.hideLoading();
            });
        }
    }
});