!function() {
    var n = {
        qiniuRegion: "",
        qiniuImageURLPrefix: "",
        qiniuUploadToken: "",
        qiniuUploadTokenURL: "",
        qiniuUploadTokenFunction: null,
        qiniuShouldUseQiniuFileName: !1
    };
    function i(i) {
        i.region ? n.qiniuRegion = i.region : console.error("qiniu uploader need your bucket region"), 
        i.uptoken ? n.qiniuUploadToken = i.uptoken : i.uptokenURL ? n.qiniuUploadTokenURL = i.uptokenURL : i.uptokenFunc && (n.qiniuUploadTokenFunction = i.uptokenFunc), 
        i.domain && (n.qiniuImageURLPrefix = i.domain), n.qiniuShouldUseQiniuFileName = i.shouldUseQiniuFileName;
    }
    function e(i, e, o, u, l, a, r, t) {
        if (null == n.qiniuUploadToken && n.qiniuUploadtoken > 0) console.error("qiniu UploadToken is null, please check the init config or networking"); else {
            var p = function(n) {
                var i = null;
                switch (n) {
                  case "ECN":
                    i = "https://up.qiniup.com";
                    break;

                  case "NCN":
                    i = "https://up-z1.qiniup.com";
                    break;

                  case "SCN":
                    i = "https://up-z2.qiniup.com";
                    break;

                  case "NA":
                    i = "https://up-na0.qiniup.com";
                    break;

                  case "ASG":
                    i = "https://up-as0.qiniup.com";
                    break;

                  default:
                    console.error("please make the region is with one of [ECN, SCN, NCN, NA, ASG]");
                }
                return i;
            }(n.qiniuRegion), c = i.split("//")[1];
            u && u.key && (c = u.key);
            var s = {
                token: n.qiniuUploadToken
            };
            n.qiniuShouldUseQiniuFileName || (s.key = c), r && r();
            var k = wx.uploadFile({
                url: p,
                filePath: i,
                name: "file",
                formData: s,
                success: function(i) {
                    var u = i.data;
                    try {
                        var l = JSON.parse(u), a = n.qiniuImageURLPrefix + "/" + l.key;
                        l.fileUrl = a, l.imageURL = a, console.log(l), e && e(l);
                    } catch (n) {
                        console.log("parse JSON failed, origin String is: " + u), o && o(n);
                    }
                },
                fail: function(n) {
                    console.error(n), o && o(n);
                },
                complete: function(n) {
                    t && t(n);
                }
            });
            k.onProgressUpdate(function(n) {
                l && l(n);
            }), a && a(function() {
                k.abort();
            });
        }
    }
    module.exports = {
        init: function(e) {
            n = {
                qiniuRegion: "",
                qiniuImageURLPrefix: "",
                qiniuUploadToken: "",
                qiniuUploadTokenURL: "",
                qiniuUploadTokenFunction: null,
                qiniuShouldUseQiniuFileName: !1
            }, i(e);
        },
        upload: function(o, u, l, a, r, t, p, c) {
            if (null == o) return void console.error("qiniu uploader need filePath to upload");
            a && i(a);
            if (n.qiniuUploadToken) e(o, u, l, a, r, t, p, c); else if (n.qiniuUploadTokenURL) s = function() {
                e(o, u, l, a, r, t, p, c);
            }, app.request({
                url: n.qiniuUploadTokenURL,
                success: function(i) {
                    var e = i.data.uptoken;
                    e && e.length > 0 ? (n.qiniuUploadToken = e, s && s()) : console.error("qiniuUploader cannot get your token, please check the uptokenURL or server");
                },
                fail: function(n) {
                    console.error("qiniu UploadToken is null, please check the init config or networking: " + n);
                }
            }); else {
                if (!n.qiniuUploadTokenFunction) return void console.error("qiniu uploader need one of [uptoken, uptokenURL, uptokenFunc]");
                if (n.qiniuUploadToken = n.qiniuUploadTokenFunction(), null == n.qiniuUploadToken && n.qiniuUploadtoken > 0) return void console.error("qiniu UploadTokenFunction result is null, please check the return value");
                e(o, u, l, a, r, t, p, c);
            }
            var s;
        }
    };
}();
