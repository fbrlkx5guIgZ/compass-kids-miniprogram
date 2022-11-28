var t = {
    s4: function() {
        return (65536 * (1 + Math.random()) | 0).toString(16).substring(1);
    },
    guid: function() {
        return t.s4() + t.s4() + t.s4() + t.s4();
    }
}, e = {
    connect: {
        cmd: "connect",
        param: {
            sdk: {
                version: 50528256,
                source: 2,
                protocol: 2
            },
            app: {
                applicationId: "a407",
                sig: "",
                timestamp: ""
            }
        }
    },
    start: {
        cmd: "start",
        param: {
            app: {
                userId: "wechat",
                applicationId: "a407",
                sig: "",
                timestamp: ""
            },
            audio: {
                audioType: "mp3",
                sampleRate: 44100,
                channel: 1,
                sampleBytes: 2
            },
            request: {
                typeThres: 0,
                precision: 1,
                attachAudioUrl: 1,
                coreType: "",
                refText: "",
                rank: 100,
                tokenId: t.guid(),
                rateScale: 1.2
            }
        }
    }
};

function r() {
    return n();
}

function a() {
    var t = "2.0.0".split(".");
    return (parseInt(t[0]) * Math.pow(2, 16) + parseInt(t[1]) * Math.pow(2, 8) + parseInt(t[2])) * Math.pow(2, 8);
}

function n() {
    var t = wx.getSystemInfoSync().platform, e = t.indexOf("Android") > -1 || t.indexOf("Linux") > -1, r = t.indexOf("ios") > -1 || t.indexOf("Mac") > -1;
    return e ? 1 : r ? 5 : 1;
}

module.exports.getEvalJson = function(t, n) {
    var s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1.2, o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en.sent.score";
    return e.connect.param.sdk.version = a(), e.connect.param.sdk.source = r(), e.start.param.app.userId = t, 
    e.start.param.request.refText = n, e.start.param.request.coreType = o, e.start.param.request.rateScale = s, 
    e;
}, module.exports.getOS = n;






