var o = require("../@babel/runtime/helpers/typeof");

module.exports = {
    weDownloadFile: function(e, c, n, t, r, a) {
        var l = wx.getFileSystemManager();
        try {
            l.mkdirSync("".concat(wx.env.USER_DATA_PATH, "/book"), !1);
        } catch (o) {
            console.log(o);
        }
        try {
            var i = l.readFileSync("".concat(wx.env.USER_DATA_PATH, "/book/book") + c + ".txt");
        } catch (r) {
            n();
            for (var s = 0; s < e.length; s++) {
                if ("mp3" == e[s].substr(-3)) var A = wx.env.USER_DATA_PATH + "/book/book" + c + "_" + (s + 1) + ".mp3"; else A = wx.env.USER_DATA_PATH + "/book/book" + c + "_" + (s + 1) + ".jpg";
                wx.downloadFile({
                    url: e[s],
                    filePath: A,
                    success: function(o) {
                        200 === o.statusCode ? (console.log(o.filePath), t()) : a();
                    },
                    fail: function(e) {
                        var n = "".concat(wx.env.USER_DATA_PATH, "/book");
                        try {
                            var t = l.readdirSync(n);
                        } catch (o) {
                            console.log(o);
                        }
                        if ("object" == o(t)) for (var r = 0; r < t.length; r++) {
                            var i = "part" + c;
                            if (-1 == t[r].indexOf(i)) try {
                                l.unlinkSync(n + "/" + t[r]);
                            } catch (o) {
                                console.log(o);
                            }
                        }
                        try {
                            l.writeFileSync("".concat(wx.env.USER_DATA_PATH, "/book/book") + c + "_err.txt", "1", "utf-8");
                        } catch (o) {
                            return void console.log(o);
                        }
                        a();
                    }
                });
            }
        }
        i && r();
    },
    weDownLoadFileChAudio: function(e, c, n, t, r, a, l) {
        var i = wx.getFileSystemManager();
        try {
            i.mkdirSync("".concat(wx.env.USER_DATA_PATH, "/book"), !1);
        } catch (o) {
            console.log(o);
        }
        try {
            var s = i.readFileSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + c + "success.txt");
        } catch (r) {
            console.log(r), n();
            for (var A = 0; A < e.length; A++) {
                var v = wx.env.USER_DATA_PATH + "/book/part" + c + "_audio" + A + ".mp3";
                wx.downloadFile({
                    url: e[A],
                    filePath: v,
                    success: function(o) {
                        200 === o.statusCode && (console.log("audio success"), t(A), l());
                    },
                    fail: function(e) {
                        console.log("DEA");
                        var n = "".concat(wx.env.USER_DATA_PATH, "/book");
                        try {
                            var t = i.readdirSync(n);
                            console.log(t);
                        } catch (o) {
                            console.log(o);
                        }
                        if ("object" == o(t)) {
                            console.log(2222222222222);
                            for (var r = 0; r < t.length; r++) {
                                var s = "part" + c;
                                if (-1 == t[r].indexOf(s)) try {
                                    i.unlinkSync(n + "/" + t[r]);
                                } catch (o) {
                                    console.log(o);
                                }
                            }
                        }
                        try {
                            i.writeFileSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + c + "_erraudio.txt", "1", "utf-8"), 
                            console.log("3333333333");
                        } catch (o) {
                            return void console.log(o);
                        }
                        a(), l();
                    }
                });
            }
        }
        s && r();
    },
    weDownLoadFileChImg: function(e, c, n, t, r, a, l) {
        var i = wx.getFileSystemManager();
        try {
            i.mkdirSync("".concat(wx.env.USER_DATA_PATH, "/book"), !1);
        } catch (o) {
            console.log(o);
        }
        try {
            var s = i.readFileSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + c + "success.txt");
        } catch (r) {
            console.log(r), n();
            for (var A = 0; A < e.length; A++) for (var v = 0; v < e[A].length; v++) {
                var g = wx.env.USER_DATA_PATH + "/book/part" + c + "_" + A + "_img" + v + ".jpg";
                wx.downloadFile({
                    url: e[A][v],
                    filePath: g,
                    success: function(o) {
                        200 === o.statusCode && (t(), l());
                    },
                    fail: function(e) {
                        console.log("DEM");
                        var n = "".concat(wx.env.USER_DATA_PATH, "/book");
                        try {
                            var t = i.readdirSync(n);
                            console.log(t);
                        } catch (o) {
                            console.log(o);
                        }
                        if (console.log(o(t)), "object" == o(t)) {
                            console.log(2222222222222);
                            for (var r = 0; r < t.length; r++) {
                                var s = "part" + c;
                                if (-1 == t[r].indexOf(s)) try {
                                    i.unlinkSync(n + "/" + t[r]), console.log("删除完成");
                                } catch (o) {
                                    console.log(o);
                                }
                            }
                        }
                        try {
                            i.writeFileSync("".concat(wx.env.USER_DATA_PATH, "/book/part") + c + "_errimg.txt", "1", "utf-8");
                        } catch (o) {
                            return void console.log(o);
                        }
                        a(), l();
                    }
                });
            }
        }
        s && r();
    }
};
