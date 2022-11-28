require("../../@babel/runtime/helpers/Arrayincludes");

var e = require("../../@babel/runtime/helpers/defineProperty"), t = require("../../@babel/runtime/helpers/createForOfIteratorHelper"), a = require("../../@babel/runtime/helpers/slicedToArray"), n = require("../../@babel/runtime/helpers/toConsumableArray"), r = require("../../@babel/runtime/helpers/objectSpread2"), o = require("../../@babel/runtime/helpers/inherits"), c = require("../../@babel/runtime/helpers/createSuper"), i = require("../../@babel/runtime/helpers/objectWithoutProperties"), f = require("../../@babel/runtime/helpers/classCallCheck"), s = require("../../@babel/runtime/helpers/createClass"), l = require("../../@babel/runtime/helpers/typeof"), d = [ "Gan", "Zhi", "nStr1", "nStr2", "nStr3", "Animals", "solarTerm", "lunarInfo", "sTermInfo", "solarMonth" ];

!function(e) {
    var t = {};
    function a(n) {
        if (t[n]) return t[n].exports;
        var r = t[n] = {
            i: n,
            l: !1,
            exports: {}
        };
        return e[n].call(r.exports, r, r.exports, a), r.l = !0, r.exports;
    }
    a.m = e, a.c = t, a.d = function(e, t, n) {
        a.o(e, t) || Object.defineProperty(e, t, {
            enumerable: !0,
            get: n
        });
    }, a.r = function(e) {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
            value: "Module"
        }), Object.defineProperty(e, "__esModule", {
            value: !0
        });
    }, a.t = function(e, t) {
        if (1 & t && (e = a(e)), 8 & t) return e;
        if (4 & t && "object" == l(e) && e && e.__esModule) return e;
        var n = Object.create(null);
        if (a.r(n), Object.defineProperty(n, "default", {
            enumerable: !0,
            value: e
        }), 2 & t && "string" != typeof e) for (var r in e) a.d(n, r, function(t) {
            return e[t];
        }.bind(null, r));
        return n;
    }, a.n = function(e) {
        var t = e && e.__esModule ? function() {
            return e.default;
        } : function() {
            return e;
        };
        return a.d(t, "a", t), t;
    }, a.o = function(e, t) {
        return Object.prototype.hasOwnProperty.call(e, t);
    }, a.p = "", a(a.s = 8);
}([ function(e, t, a) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    }), t.default = void 0;
    var n = function() {
        function e(t) {
            f(this, e), this.Component = t;
        }
        return s(e, [ {
            key: "getData",
            value: function(e) {
                var t = this.Component.data;
                return e ? e.includes(".") ? e.split(".").reduce(function(e, t) {
                    return e[t];
                }, t) : this.Component.data[e] : t;
            }
        }, {
            key: "setData",
            value: function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {};
                e && "object" == l(e) && this.Component.setData(e, t);
            }
        } ]), e;
    }();
    t.default = n;
}, function(e, t, a) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    }), t.getSystemInfo = c, t.isComponent = function(e) {
        return e && void 0 !== e.__wxExparserNodeId__ && "function" == typeof e.setData;
    }, t.isIos = u, t.shallowEqual = function e(t, a) {
        if (t === a) return !0;
        if ("object" == l(t) && null != t && "object" == l(a) && null != a) {
            if (Object.keys(t).length !== Object.keys(a).length) return !1;
            for (var n in t) {
                if (!a.hasOwnProperty(n)) return !1;
                if (!e(t[n], a[n])) return !1;
            }
            return !0;
        }
        return !1;
    }, t.getCurrentPage = b, t.getComponent = function(e) {
        var t = new i(), a = b() || {};
        if (a.selectComponent && "function" == typeof a.selectComponent) {
            if (e) return a.selectComponent(e);
            t.warn("请传入组件ID");
        } else t.warn("该基础库暂不支持多个小程序日历组件");
    }, t.uniqueArrayByDate = function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], t = {}, a = [];
        for (var n in e.forEach(function(e) {
            t["".concat(e.year, "-").concat(e.month, "-").concat(e.day)] = e;
        }), t) a.push(t[n]);
        return a;
    }, t.delRepeatedEnableDay = function() {
        var e, t, a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (2 === n.length) {
            var r = h(n), o = r.startTimestamp, c = r.endTimestamp;
            e = o, t = c;
        }
        var i = v(a);
        return i.filter(function(a) {
            return a < e || a > t;
        });
    }, t.convertEnableAreaToTimestamp = h, t.getDateTimeStamp = y, t.converEnableDaysToTimestamp = v, 
    t.initialTasks = t.GetDate = t.Slide = t.Logger = void 0;
    var n, r, o = (n = a(2)) && n.__esModule ? n : {
        default: n
    };
    function c() {
        return r || (r = wx.getSystemInfoSync());
    }
    var i = function() {
        function e() {
            f(this, e);
        }
        return s(e, [ {
            key: "info",
            value: function(e) {
                console.log("%cInfo: %c" + e, "color:#FF0080;font-weight:bold", "color: #FF509B");
            }
        }, {
            key: "warn",
            value: function(e) {
                console.log("%cWarn: %c" + e, "color:#FF6600;font-weight:bold", "color: #FF9933");
            }
        }, {
            key: "tips",
            value: function(e) {
                console.log("%cTips: %c" + e, "color:#00B200;font-weight:bold", "color: #00CC33");
            }
        } ]), e;
    }();
    t.Logger = i, t.Slide = function() {
        function e() {
            f(this, e);
        }
        return s(e, [ {
            key: "isUp",
            value: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, a = e.startX, n = e.startY, r = t.clientX - a;
                return t.clientY - n < -60 && r < 20 && r > -20 && (this.slideLock = !1, !0);
            }
        }, {
            key: "isDown",
            value: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, a = e.startX, n = e.startY, r = t.clientX - a;
                return t.clientY - n > 60 && r < 20 && r > -20;
            }
        }, {
            key: "isLeft",
            value: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, a = e.startX, n = e.startY, r = t.clientX - a, o = t.clientY - n;
                return r < -60 && o < 20 && o > -20;
            }
        }, {
            key: "isRight",
            value: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, a = e.startX, n = e.startY, r = t.clientX - a, o = t.clientY - n;
                return r > 60 && o < 20 && o > -20;
            }
        } ]), e;
    }();
    var d = function() {
        function e() {
            f(this, e);
        }
        return s(e, [ {
            key: "newDate",
            value: function(e, t, a) {
                var n = "".concat(+e, "-").concat(+t, "-").concat(+a);
                return u() && (n = "".concat(+e, "/").concat(+t, "/").concat(+a)), new Date(n);
            }
        }, {
            key: "thisMonthDays",
            value: function(e, t) {
                return new Date(Date.UTC(e, t, 0)).getUTCDate();
            }
        }, {
            key: "firstDayOfWeek",
            value: function(e, t) {
                return new Date(Date.UTC(e, t - 1, 1)).getUTCDay();
            }
        }, {
            key: "dayOfWeek",
            value: function(e, t, a) {
                return new Date(Date.UTC(e, t - 1, a)).getUTCDay();
            }
        }, {
            key: "todayDate",
            value: function() {
                var e = new Date();
                return {
                    year: e.getFullYear(),
                    month: e.getMonth() + 1,
                    date: e.getDate()
                };
            }
        }, {
            key: "todayTimestamp",
            value: function() {
                var e = this.todayDate(), t = e.year, a = e.month, n = e.date;
                return this.newDate(t, a, n).getTime();
            }
        }, {
            key: "toTimeStr",
            value: function(e) {
                return e.day && (e.date = e.day), "".concat(+e.year, "-").concat(+e.month, "-").concat(+e.date);
            }
        }, {
            key: "sortDates",
            value: function(e, t) {
                return e.sort(function(e, a) {
                    return y(e) < y(a) && "desc" !== t ? -1 : 1;
                });
            }
        }, {
            key: "prevMonth",
            value: function(e) {
                return +e.month > 1 ? {
                    year: e.year,
                    month: e.month - 1
                } : {
                    year: e.year - 1,
                    month: 12
                };
            }
        }, {
            key: "nextMonth",
            value: function(e) {
                return +e.month < 12 ? {
                    year: e.year,
                    month: e.month + 1
                } : {
                    year: e.year + 1,
                    month: 1
                };
            }
        }, {
            key: "convertLunar",
            value: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map(function(e) {
                    return e && (e.lunar = o.default.solar2lunar(+e.year, +e.month, +e.day)), e;
                });
            }
        } ]), e;
    }();
    function u() {
        var e = c();
        return /iphone|ios/i.test(e.platform);
    }
    function b() {
        var e = getCurrentPages();
        return e[e.length - 1];
    }
    function h() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], t = new d(), a = e[0].split("-"), n = e[1].split("-"), r = new i();
        return 3 !== a.length || 3 !== n.length ? (r.warn('enableArea() 参数格式为: ["2018-2-1", "2018-3-1"]'), 
        {}) : {
            start: a,
            end: n,
            startTimestamp: t.newDate(a[0], a[1], a[2]).getTime(),
            endTimestamp: t.newDate(n[0], n[1], n[2]).getTime()
        };
    }
    function y(e) {
        if ("[object Object]" === Object.prototype.toString.call(e)) return new d().newDate(e.year, e.month, e.day).getTime();
    }
    function v() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], t = new i(), a = new d(), n = [];
        return e.forEach(function(e) {
            if ("string" != typeof e) return t.warn("enableDays()入参日期格式错误");
            var r = e.split("-");
            if (3 !== r.length) return t.warn("enableDays()入参日期格式错误");
            var o = a.newDate(r[0], r[1], r[2]).getTime();
            n.push(o);
        }), n;
    }
    t.GetDate = d, t.initialTasks = {
        flag: "finished",
        tasks: []
    };
}, function(e, t, a) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    }), t.default = void 0;
    var n = {
        lunarInfo: [ 19416, 19168, 42352, 21717, 53856, 55632, 91476, 22176, 39632, 21970, 19168, 42422, 42192, 53840, 119381, 46400, 54944, 44450, 38320, 84343, 18800, 42160, 46261, 27216, 27968, 109396, 11104, 38256, 21234, 18800, 25958, 54432, 59984, 28309, 23248, 11104, 100067, 37600, 116951, 51536, 54432, 120998, 46416, 22176, 107956, 9680, 37584, 53938, 43344, 46423, 27808, 46416, 86869, 19872, 42416, 83315, 21168, 43432, 59728, 27296, 44710, 43856, 19296, 43748, 42352, 21088, 62051, 55632, 23383, 22176, 38608, 19925, 19152, 42192, 54484, 53840, 54616, 46400, 46752, 103846, 38320, 18864, 43380, 42160, 45690, 27216, 27968, 44870, 43872, 38256, 19189, 18800, 25776, 29859, 59984, 27480, 21952, 43872, 38613, 37600, 51552, 55636, 54432, 55888, 30034, 22176, 43959, 9680, 37584, 51893, 43344, 46240, 47780, 44368, 21977, 19360, 42416, 86390, 21168, 43312, 31060, 27296, 44368, 23378, 19296, 42726, 42208, 53856, 60005, 54576, 23200, 30371, 38608, 19195, 19152, 42192, 118966, 53840, 54560, 56645, 46496, 22224, 21938, 18864, 42359, 42160, 43600, 111189, 27936, 44448, 84835, 37744, 18936, 18800, 25776, 92326, 59984, 27424, 108228, 43744, 41696, 53987, 51552, 54615, 54432, 55888, 23893, 22176, 42704, 21972, 21200, 43448, 43344, 46240, 46758, 44368, 21920, 43940, 42416, 21168, 45683, 26928, 29495, 27296, 44368, 84821, 19296, 42352, 21732, 53600, 59752, 54560, 55968, 92838, 22224, 19168, 43476, 41680, 53584, 62034, 54560 ],
        solarMonth: [ 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 ],
        Gan: [ "甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸" ],
        Zhi: [ "子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥" ],
        Animals: [ "鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪" ],
        solarTerm: [ "小寒", "大寒", "立春", "雨水", "惊蛰", "春分", "清明", "谷雨", "立夏", "小满", "芒种", "夏至", "小暑", "大暑", "立秋", "处暑", "白露", "秋分", "寒露", "霜降", "立冬", "小雪", "大雪", "冬至" ],
        sTermInfo: [ "9778397bd097c36b0b6fc9274c91aa", "97b6b97bd19801ec9210c965cc920e", "97bcf97c3598082c95f8c965cc920f", "97bd0b06bdb0722c965ce1cfcc920f", "b027097bd097c36b0b6fc9274c91aa", "97b6b97bd19801ec9210c965cc920e", "97bcf97c359801ec95f8c965cc920f", "97bd0b06bdb0722c965ce1cfcc920f", "b027097bd097c36b0b6fc9274c91aa", "97b6b97bd19801ec9210c965cc920e", "97bcf97c359801ec95f8c965cc920f", "97bd0b06bdb0722c965ce1cfcc920f", "b027097bd097c36b0b6fc9274c91aa", "9778397bd19801ec9210c965cc920e", "97b6b97bd19801ec95f8c965cc920f", "97bd09801d98082c95f8e1cfcc920f", "97bd097bd097c36b0b6fc9210c8dc2", "9778397bd197c36c9210c9274c91aa", "97b6b97bd19801ec95f8c965cc920e", "97bd09801d98082c95f8e1cfcc920f", "97bd097bd097c36b0b6fc9210c8dc2", "9778397bd097c36c9210c9274c91aa", "97b6b97bd19801ec95f8c965cc920e", "97bcf97c3598082c95f8e1cfcc920f", "97bd097bd097c36b0b6fc9210c8dc2", "9778397bd097c36c9210c9274c91aa", "97b6b97bd19801ec9210c965cc920e", "97bcf97c3598082c95f8c965cc920f", "97bd097bd097c35b0b6fc920fb0722", "9778397bd097c36b0b6fc9274c91aa", "97b6b97bd19801ec9210c965cc920e", "97bcf97c3598082c95f8c965cc920f", "97bd097bd097c35b0b6fc920fb0722", "9778397bd097c36b0b6fc9274c91aa", "97b6b97bd19801ec9210c965cc920e", "97bcf97c359801ec95f8c965cc920f", "97bd097bd097c35b0b6fc920fb0722", "9778397bd097c36b0b6fc9274c91aa", "97b6b97bd19801ec9210c965cc920e", "97bcf97c359801ec95f8c965cc920f", "97bd097bd097c35b0b6fc920fb0722", "9778397bd097c36b0b6fc9274c91aa", "97b6b97bd19801ec9210c965cc920e", "97bcf97c359801ec95f8c965cc920f", "97bd097bd07f595b0b6fc920fb0722", "9778397bd097c36b0b6fc9210c8dc2", "9778397bd19801ec9210c9274c920e", "97b6b97bd19801ec95f8c965cc920f", "97bd07f5307f595b0b0bc920fb0722", "7f0e397bd097c36b0b6fc9210c8dc2", "9778397bd097c36c9210c9274c920e", "97b6b97bd19801ec95f8c965cc920f", "97bd07f5307f595b0b0bc920fb0722", "7f0e397bd097c36b0b6fc9210c8dc2", "9778397bd097c36c9210c9274c91aa", "97b6b97bd19801ec9210c965cc920e", "97bd07f1487f595b0b0bc920fb0722", "7f0e397bd097c36b0b6fc9210c8dc2", "9778397bd097c36b0b6fc9274c91aa", "97b6b97bd19801ec9210c965cc920e", "97bcf7f1487f595b0b0bb0b6fb0722", "7f0e397bd097c35b0b6fc920fb0722", "9778397bd097c36b0b6fc9274c91aa", "97b6b97bd19801ec9210c965cc920e", "97bcf7f1487f595b0b0bb0b6fb0722", "7f0e397bd097c35b0b6fc920fb0722", "9778397bd097c36b0b6fc9274c91aa", "97b6b97bd19801ec9210c965cc920e", "97bcf7f1487f531b0b0bb0b6fb0722", "7f0e397bd097c35b0b6fc920fb0722", "9778397bd097c36b0b6fc9274c91aa", "97b6b97bd19801ec9210c965cc920e", "97bcf7f1487f531b0b0bb0b6fb0722", "7f0e397bd07f595b0b6fc920fb0722", "9778397bd097c36b0b6fc9274c91aa", "97b6b97bd19801ec9210c9274c920e", "97bcf7f0e47f531b0b0bb0b6fb0722", "7f0e397bd07f595b0b0bc920fb0722", "9778397bd097c36b0b6fc9210c91aa", "97b6b97bd197c36c9210c9274c920e", "97bcf7f0e47f531b0b0bb0b6fb0722", "7f0e397bd07f595b0b0bc920fb0722", "9778397bd097c36b0b6fc9210c8dc2", "9778397bd097c36c9210c9274c920e", "97b6b7f0e47f531b0723b0b6fb0722", "7f0e37f5307f595b0b0bc920fb0722", "7f0e397bd097c36b0b6fc9210c8dc2", "9778397bd097c36b0b70c9274c91aa", "97b6b7f0e47f531b0723b0b6fb0721", "7f0e37f1487f595b0b0bb0b6fb0722", "7f0e397bd097c35b0b6fc9210c8dc2", "9778397bd097c36b0b6fc9274c91aa", "97b6b7f0e47f531b0723b0b6fb0721", "7f0e27f1487f595b0b0bb0b6fb0722", "7f0e397bd097c35b0b6fc920fb0722", "9778397bd097c36b0b6fc9274c91aa", "97b6b7f0e47f531b0723b0b6fb0721", "7f0e27f1487f531b0b0bb0b6fb0722", "7f0e397bd097c35b0b6fc920fb0722", "9778397bd097c36b0b6fc9274c91aa", "97b6b7f0e47f531b0723b0b6fb0721", "7f0e27f1487f531b0b0bb0b6fb0722", "7f0e397bd097c35b0b6fc920fb0722", "9778397bd097c36b0b6fc9274c91aa", "97b6b7f0e47f531b0723b0b6fb0721", "7f0e27f1487f531b0b0bb0b6fb0722", "7f0e397bd07f595b0b0bc920fb0722", "9778397bd097c36b0b6fc9274c91aa", "97b6b7f0e47f531b0723b0787b0721", "7f0e27f0e47f531b0b0bb0b6fb0722", "7f0e397bd07f595b0b0bc920fb0722", "9778397bd097c36b0b6fc9210c91aa", "97b6b7f0e47f149b0723b0787b0721", "7f0e27f0e47f531b0723b0b6fb0722", "7f0e397bd07f595b0b0bc920fb0722", "9778397bd097c36b0b6fc9210c8dc2", "977837f0e37f149b0723b0787b0721", "7f07e7f0e47f531b0723b0b6fb0722", "7f0e37f5307f595b0b0bc920fb0722", "7f0e397bd097c35b0b6fc9210c8dc2", "977837f0e37f14998082b0787b0721", "7f07e7f0e47f531b0723b0b6fb0721", "7f0e37f1487f595b0b0bb0b6fb0722", "7f0e397bd097c35b0b6fc9210c8dc2", "977837f0e37f14998082b0787b06bd", "7f07e7f0e47f531b0723b0b6fb0721", "7f0e27f1487f531b0b0bb0b6fb0722", "7f0e397bd097c35b0b6fc920fb0722", "977837f0e37f14998082b0787b06bd", "7f07e7f0e47f531b0723b0b6fb0721", "7f0e27f1487f531b0b0bb0b6fb0722", "7f0e397bd097c35b0b6fc920fb0722", "977837f0e37f14998082b0787b06bd", "7f07e7f0e47f531b0723b0b6fb0721", "7f0e27f1487f531b0b0bb0b6fb0722", "7f0e397bd07f595b0b0bc920fb0722", "977837f0e37f14998082b0787b06bd", "7f07e7f0e47f531b0723b0b6fb0721", "7f0e27f1487f531b0b0bb0b6fb0722", "7f0e397bd07f595b0b0bc920fb0722", "977837f0e37f14998082b0787b06bd", "7f07e7f0e47f149b0723b0787b0721", "7f0e27f0e47f531b0b0bb0b6fb0722", "7f0e397bd07f595b0b0bc920fb0722", "977837f0e37f14998082b0723b06bd", "7f07e7f0e37f149b0723b0787b0721", "7f0e27f0e47f531b0723b0b6fb0722", "7f0e397bd07f595b0b0bc920fb0722", "977837f0e37f14898082b0723b02d5", "7ec967f0e37f14998082b0787b0721", "7f07e7f0e47f531b0723b0b6fb0722", "7f0e37f1487f595b0b0bb0b6fb0722", "7f0e37f0e37f14898082b0723b02d5", "7ec967f0e37f14998082b0787b0721", "7f07e7f0e47f531b0723b0b6fb0722", "7f0e37f1487f531b0b0bb0b6fb0722", "7f0e37f0e37f14898082b0723b02d5", "7ec967f0e37f14998082b0787b06bd", "7f07e7f0e47f531b0723b0b6fb0721", "7f0e37f1487f531b0b0bb0b6fb0722", "7f0e37f0e37f14898082b072297c35", "7ec967f0e37f14998082b0787b06bd", "7f07e7f0e47f531b0723b0b6fb0721", "7f0e27f1487f531b0b0bb0b6fb0722", "7f0e37f0e37f14898082b072297c35", "7ec967f0e37f14998082b0787b06bd", "7f07e7f0e47f531b0723b0b6fb0721", "7f0e27f1487f531b0b0bb0b6fb0722", "7f0e37f0e366aa89801eb072297c35", "7ec967f0e37f14998082b0787b06bd", "7f07e7f0e47f149b0723b0787b0721", "7f0e27f1487f531b0b0bb0b6fb0722", "7f0e37f0e366aa89801eb072297c35", "7ec967f0e37f14998082b0723b06bd", "7f07e7f0e47f149b0723b0787b0721", "7f0e27f0e47f531b0723b0b6fb0722", "7f0e37f0e366aa89801eb072297c35", "7ec967f0e37f14998082b0723b06bd", "7f07e7f0e37f14998083b0787b0721", "7f0e27f0e47f531b0723b0b6fb0722", "7f0e37f0e366aa89801eb072297c35", "7ec967f0e37f14898082b0723b02d5", "7f07e7f0e37f14998082b0787b0721", "7f07e7f0e47f531b0723b0b6fb0722", "7f0e36665b66aa89801e9808297c35", "665f67f0e37f14898082b0723b02d5", "7ec967f0e37f14998082b0787b0721", "7f07e7f0e47f531b0723b0b6fb0722", "7f0e36665b66a449801e9808297c35", "665f67f0e37f14898082b0723b02d5", "7ec967f0e37f14998082b0787b06bd", "7f07e7f0e47f531b0723b0b6fb0721", "7f0e36665b66a449801e9808297c35", "665f67f0e37f14898082b072297c35", "7ec967f0e37f14998082b0787b06bd", "7f07e7f0e47f531b0723b0b6fb0721", "7f0e26665b66a449801e9808297c35", "665f67f0e37f1489801eb072297c35", "7ec967f0e37f14998082b0787b06bd", "7f07e7f0e47f531b0723b0b6fb0721", "7f0e27f1487f531b0b0bb0b6fb0722" ],
        nStr1: [ "日", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十" ],
        nStr2: [ "初", "十", "廿", "卅" ],
        nStr3: [ "正", "二", "三", "四", "五", "六", "七", "八", "九", "十", "冬", "腊" ],
        lYearDays: function(e) {
            var t, a = 348;
            for (t = 32768; t > 8; t >>= 1) a += n.lunarInfo[e - 1900] & t ? 1 : 0;
            return a + n.leapDays(e);
        },
        leapMonth: function(e) {
            return 15 & n.lunarInfo[e - 1900];
        },
        leapDays: function(e) {
            return n.leapMonth(e) ? 65536 & n.lunarInfo[e - 1900] ? 30 : 29 : 0;
        },
        monthDays: function(e, t) {
            return t > 12 || t < 1 ? -1 : n.lunarInfo[e - 1900] & 65536 >> t ? 30 : 29;
        },
        solarDays: function(e, t) {
            if (t > 12 || t < 1) return -1;
            var a = t - 1;
            return 1 == +a ? e % 4 == 0 && e % 100 != 0 || e % 400 == 0 ? 29 : 28 : n.solarMonth[a];
        },
        toGanZhiYear: function(e) {
            var t = (e - 3) % 10, a = (e - 3) % 12;
            return 0 == +t && (t = 10), 0 == +a && (a = 12), n.Gan[t - 1] + n.Zhi[a - 1];
        },
        toAstro: function(e, t) {
            return "魔羯水瓶双鱼白羊金牛双子巨蟹狮子处女天秤天蝎射手魔羯".substr(2 * e - (t < [ 20, 19, 21, 21, 21, 22, 23, 23, 23, 23, 22, 22 ][e - 1] ? 2 : 0), 2) + "座";
        },
        toGanZhi: function(e) {
            return n.Gan[e % 10] + n.Zhi[e % 12];
        },
        getTerm: function(e, t) {
            if (e < 1900 || e > 2100) return -1;
            if (t < 1 || t > 24) return -1;
            var a = n.sTermInfo[e - 1900], r = [ parseInt("0x" + a.substr(0, 5)).toString(), parseInt("0x" + a.substr(5, 5)).toString(), parseInt("0x" + a.substr(10, 5)).toString(), parseInt("0x" + a.substr(15, 5)).toString(), parseInt("0x" + a.substr(20, 5)).toString(), parseInt("0x" + a.substr(25, 5)).toString() ], o = [ r[0].substr(0, 1), r[0].substr(1, 2), r[0].substr(3, 1), r[0].substr(4, 2), r[1].substr(0, 1), r[1].substr(1, 2), r[1].substr(3, 1), r[1].substr(4, 2), r[2].substr(0, 1), r[2].substr(1, 2), r[2].substr(3, 1), r[2].substr(4, 2), r[3].substr(0, 1), r[3].substr(1, 2), r[3].substr(3, 1), r[3].substr(4, 2), r[4].substr(0, 1), r[4].substr(1, 2), r[4].substr(3, 1), r[4].substr(4, 2), r[5].substr(0, 1), r[5].substr(1, 2), r[5].substr(3, 1), r[5].substr(4, 2) ];
            return parseInt(o[t - 1]);
        },
        toChinaMonth: function(e) {
            if (e > 12 || e < 1) return -1;
            var t = n.nStr3[e - 1];
            return t += "月";
        },
        toChinaDay: function(e) {
            var t;
            switch (e) {
              case 10:
                t = "初十";
                break;

              case 20:
                t = "二十";
                break;

              case 30:
                t = "三十";
                break;

              default:
                t = n.nStr2[Math.floor(e / 10)], t += n.nStr1[e % 10];
            }
            return t;
        },
        getAnimal: function(e) {
            return n.Animals[(e - 4) % 12];
        },
        solar2lunar: function(e, t, a) {
            if (e < 1900 || e > 2100) return -1;
            if (1900 == +e && 1 == +t && +a < 31) return -1;
            var r, o, c, i = 0;
            e = (r = e ? new Date(e, parseInt(t) - 1, a) : new Date()).getFullYear(), t = r.getMonth() + 1, 
            a = r.getDate();
            var f = (Date.UTC(r.getFullYear(), r.getMonth(), r.getDate()) - Date.UTC(1900, 0, 31)) / 864e5;
            for (o = 1900; o < 2101 && f > 0; o++) f -= i = n.lYearDays(o);
            f < 0 && (f += i, o--);
            var s = new Date(), l = !1;
            s.getFullYear() === +e && s.getMonth() + 1 === +t && s.getDate() === +a && (l = !0);
            var d = r.getDay(), u = n.nStr1[d];
            0 == +d && (d = 7);
            var b = o;
            c = n.leapMonth(o);
            var h = !1;
            for (o = 1; o < 13 && f > 0; o++) c > 0 && o === c + 1 && !1 === h ? (--o, h = !0, 
            i = n.leapDays(b)) : i = n.monthDays(b, o), !0 === h && o === c + 1 && (h = !1), 
            f -= i;
            0 === f && c > 0 && o === c + 1 && (h ? h = !1 : (h = !0, --o)), f < 0 && (f += i, 
            --o);
            var y = o, v = f + 1, m = t - 1, g = n.toGanZhiYear(b), p = n.getTerm(e, 2 * t - 1), D = n.getTerm(e, 2 * t), T = n.toGanZhi(12 * (e - 1900) + t + 11);
            a >= p && (T = n.toGanZhi(12 * (e - 1900) + t + 12));
            var w = !1, C = null;
            +p === a && (w = !0, C = n.solarTerm[2 * t - 2]), +D === a && (w = !0, C = n.solarTerm[2 * t - 1]);
            var k = Date.UTC(e, m, 1, 0, 0, 0, 0) / 864e5 + 25567 + 10, M = n.toGanZhi(k + a - 1), _ = n.toAstro(t, a);
            return {
                lYear: b,
                lMonth: y,
                lDay: v,
                Animal: n.getAnimal(b),
                IMonthCn: (h ? "闰" : "") + n.toChinaMonth(y),
                IDayCn: n.toChinaDay(v),
                cYear: e,
                cMonth: t,
                cDay: a,
                gzYear: g,
                gzMonth: T,
                gzDay: M,
                isToday: l,
                isLeap: h,
                nWeek: d,
                ncWeek: "星期" + u,
                isTerm: w,
                Term: C,
                astro: _
            };
        },
        lunar2solar: function(e, t, a, r) {
            r = !!r;
            var o = n.leapMonth(e);
            if (r && o !== t) return -1;
            if (2100 == +e && 12 == +t && +a > 1 || 1900 == +e && 1 == +t && +a < 31) return -1;
            var c = n.monthDays(e, t), i = c;
            if (r && (i = n.leapDays(e, t)), e < 1900 || e > 2100 || a > i) return -1;
            for (var f = 0, s = 1900; s < e; s++) f += n.lYearDays(s);
            for (var l = 0, d = !1, u = 1; u < t; u++) l = n.leapMonth(e), d || l <= u && l > 0 && (f += n.leapDays(e), 
            d = !0), f += n.monthDays(e, u);
            r && (f += c);
            var b = Date.UTC(1900, 1, 30, 0, 0, 0), h = new Date(864e5 * (f + a - 31) + b), y = h.getUTCFullYear(), v = h.getUTCMonth() + 1, m = h.getUTCDate();
            return n.solar2lunar(y, v, m);
        }
    }, r = (n.Gan, n.Zhi, n.nStr1, n.nStr2, n.nStr3, n.Animals, n.solarTerm, n.lunarInfo, 
    n.sTermInfo, n.solarMonth, i(n, d));
    t.default = r;
}, function(e, t, a) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    }), t.default = void 0;
    var i = b(a(0)), l = b(a(4)), d = b(a(2)), u = a(1);
    function b(e) {
        return e && e.__esModule ? e : {
            default: e
        };
    }
    var h = new u.Logger(), y = new u.GetDate(), v = Object.prototype.toString, m = function(e) {
        o(a, e);
        var t = c(a);
        function a(e) {
            var n;
            return f(this, a), (n = t.call(this, e)).Component = e, n;
        }
        return s(a, [ {
            key: "getCalendarConfig",
            value: function() {
                return this.Component.config;
            }
        }, {
            key: "buildDate",
            value: function(e, t) {
                for (var a = y.todayDate(), n = y.thisMonthDays(e, t), r = [], o = 1; o <= n; o++) {
                    var c = +a.year == +e && +a.month == +t && o === +a.date, i = this.getCalendarConfig(), f = {
                        year: e,
                        month: t,
                        day: o,
                        choosed: !1,
                        week: y.dayOfWeek(e, t, o),
                        isToday: c && i.highlightToday,
                        lunar: d.default.solar2lunar(+e, +t, +o)
                    };
                    r.push(f);
                }
                return r;
            }
        }, {
            key: "enableArea",
            value: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                if (2 === e.length) {
                    if (this.__judgeParam(e)) {
                        var t = this.getData("calendar"), a = t.days, n = void 0 === a ? [] : a, r = t.selectedDay, o = void 0 === r ? [] : r, c = (0, 
                        u.convertEnableAreaToTimestamp)(e), i = c.startTimestamp, f = c.endTimestamp, s = this.__handleEnableArea({
                            dateArea: e,
                            days: n,
                            startTimestamp: i,
                            endTimestamp: f
                        }, o);
                        this.setData({
                            "calendar.enableArea": e,
                            "calendar.days": s.dates,
                            "calendar.selectedDay": s.selectedDay,
                            "calendar.enableAreaTimestamp": [ i, f ]
                        });
                    }
                } else h.warn('enableArea()参数需为时间范围数组，形如：["2018-8-4" , "2018-8-24"]');
            }
        }, {
            key: "enableDays",
            value: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], t = this.getData("calendar"), a = t.enableArea, n = void 0 === a ? [] : a, r = [];
                r = n.length ? (0, u.delRepeatedEnableDay)(e, n) : (0, u.converEnableDaysToTimestamp)(e);
                var o = this.getData("calendar"), c = o.days, i = void 0 === c ? [] : c, f = o.selectedDay, s = void 0 === f ? [] : f, l = this.__handleEnableDays({
                    days: i,
                    expectEnableDaysTimestamp: r
                }, s);
                this.setData({
                    "calendar.days": l.dates,
                    "calendar.selectedDay": l.selectedDay,
                    "calendar.enableDays": e,
                    "calendar.enableDaysTimestamp": r
                });
            }
        }, {
            key: "setSelectedDays",
            value: function(e) {
                if (!(0, l.default)(this.Component).getCalendarConfig().multi) return h.warn("单选模式下不能设置多日期选中，请配置 multi");
                var t = this.getData("calendar").days, a = [];
                if (e) {
                    if (e && e.length) {
                        var n = this.__handleSelectedDays(t, a, e);
                        t = n.dates, a = n.selectedDates;
                    }
                } else t.map(function(e) {
                    e.choosed = !0, e.showTodoLabel = !1;
                }), a = t;
                (0, l.default)(this.Component).setCalendarConfig("multi", !0), this.setData({
                    "calendar.days": t,
                    "calendar.selectedDay": a
                });
            }
        }, {
            key: "disableDays",
            value: function(e) {
                var t = this.getData("calendar"), a = t.disableDays, n = void 0 === a ? [] : a, r = t.days;
                if ("[object Array]" !== Object.prototype.toString.call(e)) return h.warn("disableDays 参数为数组");
                var o = [];
                if (e.length) {
                    var c = (o = (0, u.uniqueArrayByDate)(e.concat(n))).map(function(e) {
                        return y.toTimeStr(e);
                    });
                    r.forEach(function(e) {
                        var t = y.toTimeStr(e);
                        c.includes(t) && (e.disable = !0);
                    });
                } else r.forEach(function(e) {
                    e.disable = !1;
                });
                this.setData({
                    "calendar.days": r,
                    "calendar.disableDays": o
                });
            }
        }, {
            key: "chooseArea",
            value: function() {
                var e = this, t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return new Promise(function(a, n) {
                    if (1 === t.length && (t = t.concat(t)), 2 === t.length && e.__judgeParam(t)) {
                        var o = (0, l.default)(e.Component).getCalendarConfig(), c = (0, u.convertEnableAreaToTimestamp)(t), i = c.startTimestamp, f = c.endTimestamp;
                        e.setData({
                            calendarConfig: r(r({}, o), {}, {
                                chooseAreaMode: !0,
                                mulit: !0
                            }),
                            "calendar.chooseAreaTimestamp": [ i, f ]
                        }, function() {
                            e.__chooseContinuousDates(i, f).then(a).catch(n);
                        });
                    }
                });
            }
        }, {
            key: "__pusheNextMonthDateArea",
            value: function(e, t, a, n) {
                for (var o = this.buildDate(e.year, e.month), c = o.length, i = 0; i < c; i++) {
                    var f = o[i], s = (0, u.getDateTimeStamp)(f);
                    s <= a && s >= t && n.push(r(r({}, f), {}, {
                        choosed: !0
                    })), i === c - 1 && s < a && this.__pusheNextMonthDateArea(y.nextMonth(f), t, a, n);
                }
            }
        }, {
            key: "__pushPrevMonthDateArea",
            value: function(e, t, a, n) {
                for (var o = y.sortDates(this.buildDate(e.year, e.month), "desc"), c = o.length, i = (0, 
                u.getDateTimeStamp)(o[0]), f = 0; f < c; f++) {
                    var s = o[f], l = (0, u.getDateTimeStamp)(s);
                    l >= t && l <= a && n.push(r(r({}, s), {}, {
                        choosed: !0
                    })), f === c - 1 && i > t && this.__pushPrevMonthDateArea(y.prevMonth(s), t, a, n);
                }
            }
        }, {
            key: "__calcDateWhenNotInOneMonth",
            value: function(e) {
                var t = e.firstDate, a = e.lastDate, r = e.startTimestamp, o = e.endTimestamp, c = e.filterSelectedDate;
                return (0, u.getDateTimeStamp)(t) > r && this.__pushPrevMonthDateArea(y.prevMonth(t), r, o, c), 
                (0, u.getDateTimeStamp)(a) < o && this.__pusheNextMonthDateArea(y.nextMonth(a), r, o, c), 
                n(y.sortDates(c));
            }
        }, {
            key: "__chooseContinuousDates",
            value: function(e, t) {
                var a = this;
                return new Promise(function(r, o) {
                    var c = a.getData("calendar"), i = c.days, f = c.selectedDay, s = [], l = [];
                    (void 0 === f ? [] : f).forEach(function(a) {
                        var n = (0, u.getDateTimeStamp)(a);
                        n >= e && n <= t && (l.push(a), s.push(y.toTimeStr(a)));
                    }), i.forEach(function(a) {
                        var n = (0, u.getDateTimeStamp)(a), r = s.includes(y.toTimeStr(a));
                        if (n >= e && n <= t) {
                            if (r) return;
                            a.choosed = !0, l.push(a);
                        } else if (a.choosed = !1, r) {
                            var o = l.findIndex(function(e) {
                                return y.toTimeStr(e) === y.toTimeStr(a);
                            });
                            o > -1 && l.splice(o, 1);
                        }
                    });
                    var d = i[0], b = i[i.length - 1], h = a.__calcDateWhenNotInOneMonth({
                        firstDate: d,
                        lastDate: b,
                        startTimestamp: e,
                        endTimestamp: t,
                        filterSelectedDate: l
                    });
                    try {
                        a.setData({
                            "calendar.days": n(i),
                            "calendar.selectedDay": h
                        }, function() {
                            r(h);
                        });
                    } catch (e) {
                        o(e);
                    }
                });
            }
        }, {
            key: "setDateStyle",
            value: function(e) {
                if ("[object Array]" === v.call(e)) {
                    var t = this.getData("calendar"), a = t.days, o = t.specialStyleDates;
                    "[object Array]" === v.call(o) && (e = (0, u.uniqueArrayByDate)([].concat(n(o), n(e))));
                    var c = e.map(function(e) {
                        return "".concat(e.year, "_").concat(e.month, "_").concat(e.day);
                    }), i = a.map(function(t) {
                        var a = c.indexOf("".concat(t.year, "_").concat(t.month, "_").concat(t.day));
                        return a > -1 ? r(r({}, t), {}, {
                            class: e[a].class
                        }) : r({}, t);
                    });
                    this.setData({
                        "calendar.days": i,
                        "calendar.specialStyleDates": e
                    });
                }
            }
        }, {
            key: "__judgeParam",
            value: function(e) {
                var t = (0, u.convertEnableAreaToTimestamp)(e), a = t.start, n = t.end, r = t.startTimestamp, o = t.endTimestamp;
                if (a && n) {
                    var c = y.thisMonthDays(a[0], a[1]), i = y.thisMonthDays(n[0], n[1]);
                    return a[2] > c || a[2] < 1 ? (h.warn("enableArea() 开始日期错误，指定日期不在当前月份天数范围内"), !1) : a[1] > 12 || a[1] < 1 ? (h.warn("enableArea() 开始日期错误，月份超出1-12月份"), 
                    !1) : n[2] > i || n[2] < 1 ? (h.warn("enableArea() 截止日期错误，指定日期不在当前月份天数范围内"), !1) : n[1] > 12 || n[1] < 1 ? (h.warn("enableArea() 截止日期错误，月份超出1-12月份"), 
                    !1) : !(r > o && (h.warn("enableArea()参数最小日期大于了最大日期"), 1));
                }
            }
        }, {
            key: "__getDisableDateTimestamp",
            value: function() {
                var e, t = this.getCalendarConfig().disableMode || {}, a = t.date, n = t.type;
                if (a) {
                    var r = a.split("-");
                    if (r.length < 3) return h.warn("配置 disableMode.date 格式错误"), {};
                    e = (0, u.getDateTimeStamp)({
                        year: +r[0],
                        month: +r[1],
                        day: +r[2]
                    });
                }
                return {
                    disableDateTimestamp: e,
                    disableType: n
                };
            }
        }, {
            key: "__handleEnableArea",
            value: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], a = e.area, r = e.days, o = e.startTimestamp, c = e.endTimestamp, i = this.getData("calendar.enableDays") || [], f = [];
                i.length && (f = (0, u.delRepeatedEnableDay)(i, a));
                var s = this.__getDisableDateTimestamp(), l = s.disableDateTimestamp, d = s.disableType, b = n(r);
                return b.forEach(function(e) {
                    var a = +y.newDate(e.year, e.month, e.day).getTime();
                    (+o > a || a > +c) && !f.includes(a) || "before" === d && l && a < l || "after" === d && l && a > l ? (e.disable = !0, 
                    e.choosed && (e.choosed = !1, t = t.filter(function(t) {
                        return y.toTimeStr(e) !== y.toTimeStr(t);
                    }))) : e.disable && (e.disable = !1);
                }), {
                    dates: b,
                    selectedDay: t
                };
            }
        }, {
            key: "__handleEnableDays",
            value: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], a = e.days, r = e.expectEnableDaysTimestamp, o = this.getData("calendar"), c = o.enableAreaTimestamp, i = void 0 === c ? [] : c, f = n(a);
                return f.forEach(function(e) {
                    var a = y.newDate(e.year, e.month, e.day).getTime(), n = !1;
                    i.length ? (+i[0] > +a || +a > +i[1]) && !r.includes(+a) && (n = !0) : r.includes(+a) || (n = !0), 
                    n ? (e.disable = !0, e.choosed && (e.choosed = !1, t = t.filter(function(t) {
                        return y.toTimeStr(e) !== y.toTimeStr(t);
                    }))) : e.disable = !1;
                }), {
                    dates: f,
                    selectedDay: t
                };
            }
        }, {
            key: "__handleSelectedDays",
            value: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], a = arguments.length > 2 ? arguments[2] : void 0, r = this.getData("calendar"), o = r.selectedDay, c = r.showLabelAlways;
                t = o && o.length ? (0, u.uniqueArrayByDate)(o.concat(a)) : a;
                var i = e[0], f = i.year, s = i.month, l = [];
                return t.forEach(function(e) {
                    +e.year == +f && +e.month == +s && l.push(y.toTimeStr(e));
                }), n(e).map(function(e) {
                    l.includes(y.toTimeStr(e)) && (e.choosed = !0, c && e.showTodoLabel ? e.showTodoLabel = !0 : e.showTodoLabel = !1);
                }), {
                    dates: e,
                    selectedDates: t
                };
            }
        } ]), a;
    }(i.default);
    t.default = function(e) {
        return new m(e);
    };
}, function(e, t, a) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    }), t.default = void 0;
    var n, i = function(e) {
        o(a, e);
        var t = c(a);
        function a(e) {
            var n;
            return f(this, a), (n = t.call(this, e)).Component = e, n;
        }
        return s(a, [ {
            key: "getCalendarConfig",
            value: function() {
                return this.Component && this.Component.config ? this.Component.config : {};
            }
        }, {
            key: "setCalendarConfig",
            value: function(e) {
                var t = this;
                return new Promise(function(a, n) {
                    if (t.Component && t.Component.config) {
                        var o = r(r({}, t.Component.config), e);
                        t.Component.config = o, t.setData({
                            calendarConfig: o
                        }, function() {
                            a(o);
                        });
                    } else n("异常：未找到组件配置信息");
                });
            }
        } ]), a;
    }(((n = a(0)) && n.__esModule ? n : {
        default: n
    }).default);
    t.default = function(e) {
        return new i(e);
    };
}, function(e, t, a) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    }), t.default = void 0;
    var i = y(a(3)), l = y(a(0)), d = y(a(6)), u = y(a(4)), b = y(a(2)), h = a(1);
    function y(e) {
        return e && e.__esModule ? e : {
            default: e
        };
    }
    var v = new h.GetDate(), m = new h.Logger(), g = function(e) {
        o(a, e);
        var t = c(a);
        function a(e) {
            var n;
            return f(this, a), (n = t.call(this, e)).Component = e, n.getCalendarConfig = (0, 
            u.default)(n.Component).getCalendarConfig, n;
        }
        return s(a, [ {
            key: "switchWeek",
            value: function(e, t) {
                var a = this;
                return new Promise(function(n, r) {
                    if ((0, u.default)(a.Component).getCalendarConfig().multi) return m.warn("多选模式不能切换周月视图");
                    var o = a.getData("calendar"), c = o.selectedDay, i = void 0 === c ? [] : c, f = o.curYear, s = o.curMonth, l = [], b = !1;
                    i.length ? l = i[0] : ((l = v.todayDate()).day = l.date, b = !0);
                    var h = t || l, y = h, g = y.year, p = y.month, D = f !== g || s !== p;
                    if ("week" === e) {
                        if (a.Component.weekMode) return;
                        (i.length && D || !i.length) && (b = !0, h = {
                            year: f,
                            month: s,
                            day: h.day
                        }), a.Component.weekMode = !0, a.setData({
                            "calendarConfig.weekMode": !0
                        }), a.jump(h, b).then(n).catch(r);
                    } else {
                        a.Component.weekMode = !1, a.setData({
                            "calendarConfig.weekMode": !1
                        });
                        var T = i.length && D || !i.length;
                        (0, d.default)(a.Component).renderCalendar(f, s, h.day, T).then(n).catch(r);
                    }
                });
            }
        }, {
            key: "updateCurrYearAndMonth",
            value: function(e) {
                var t = this.getData("calendar"), a = t.days, n = t.curYear, r = t.curMonth, o = a[0].month, c = a[a.length - 1].month, i = v.thisMonthDays(n, r), f = a[a.length - 1], s = a[0];
                return (f.day + 7 > i || r === o && o !== c) && "next" === e ? (r += 1) > 12 && (n += 1, 
                r = 1) : (+s.day <= 7 || r === c && o !== c) && "prev" === e && ((r -= 1) <= 0 && (n -= 1, 
                r = 12)), {
                    Uyear: n,
                    Umonth: r
                };
            }
        }, {
            key: "calculateLastDay",
            value: function() {
                var e = this.getData("calendar"), t = e.days, a = void 0 === t ? [] : t, n = e.curYear, r = e.curMonth;
                return {
                    lastDayInThisWeek: a[a.length - 1].day,
                    lastDayInThisMonth: v.thisMonthDays(n, r)
                };
            }
        }, {
            key: "calculateFirstDay",
            value: function() {
                return {
                    firstDayInThisWeek: this.getData("calendar").days[0].day
                };
            }
        }, {
            key: "firstWeekInMonth",
            value: function(e, t, a) {
                var n = v.dayOfWeek(e, t, 1);
                a && 0 === n && (n = 7);
                var r = [ 0, 7 - n ][1], o = this.getData("calendar.days") || [];
                return this.Component.weekMode && (o = (0, i.default)(this.Component).buildDate(e, t)), 
                o.slice(0, a ? r + 1 : r);
            }
        }, {
            key: "lastWeekInMonth",
            value: function(e, t, a) {
                var n = v.thisMonthDays(e, t), r = n - v.dayOfWeek(e, t, n), o = n, c = this.getData("calendar.days") || [];
                return this.Component.weekMode && (c = (0, i.default)(this.Component).buildDate(e, t)), 
                c.slice(a ? r : r - 1, o);
            }
        }, {
            key: "__getDisableDateTimestamp",
            value: function(e) {
                var t, a = e.disableMode || {}, n = a.date, r = a.type;
                if (n) {
                    var o = n.split("-");
                    if (o.length < 3) return m.warn("配置 disableMode.date 格式错误"), {};
                    t = (0, h.getDateTimeStamp)({
                        year: +o[0],
                        month: +o[1],
                        day: +o[2]
                    });
                }
                return {
                    disableDateTimestamp: t,
                    disableType: r
                };
            }
        }, {
            key: "initSelectedDay",
            value: function(e) {
                var t = this, a = n(e), o = this.getData("calendar").selectedDay, c = (void 0 === o ? [] : o).map(function(e) {
                    return "".concat(+e.year, "-").concat(+e.month, "-").concat(+e.day);
                }), i = this.getCalendarConfig(), f = this.__getDisableDateTimestamp(i), s = f.disableDateTimestamp, l = f.disableType;
                return a = a.map(function(e) {
                    if (!e) return {};
                    var a = (0, h.getDateTimeStamp)(e), n = r({}, e);
                    return c.includes("".concat(+n.year, "-").concat(+n.month, "-").concat(+n.day)) ? n.choosed = !0 : n.choosed = !1, 
                    ("after" === l && a > s || "before" === l && a < s) && (n.disable = !0), n = t.__setTodoWhenJump(n, i), 
                    i.showLunar && (n = t.__setSolarLunar(n)), i.highlightToday && (n = t.__highlightToday(n)), 
                    n;
                });
            }
        }, {
            key: "setEnableAreaOnWeekMode",
            value: function() {
                var e = this, t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], a = this.getData("calendar"), n = a.enableAreaTimestamp, r = void 0 === n ? [] : n, o = a.enableDaysTimestamp, c = void 0 === o ? [] : o;
                t.forEach(function(t) {
                    var a = v.newDate(t.year, t.month, t.day).getTime(), n = !1;
                    r.length ? (+r[0] > +a || +a > +r[1]) && !c.includes(+a) && (n = !0) : c.length && !c.includes(+a) && (n = !0), 
                    n && (t.disable = !0, t.choosed = !1);
                    var o = (0, u.default)(e.Component).getCalendarConfig(), i = e.__getDisableDateTimestamp(o), f = i.disableDateTimestamp, s = i.disableType;
                    ("before" === s && a < f || "after" === s && a > f) && (t.disable = !0);
                });
            }
        }, {
            key: "updateYMWhenSwipeCalendarHasSelected",
            value: function(e) {
                var t = e.filter(function(e) {
                    return e.choosed;
                });
                if (t && t.length) {
                    var a = t[0];
                    return {
                        year: a.year,
                        month: a.month
                    };
                }
                return {};
            }
        }, {
            key: "calculateNextWeekDays",
            value: function() {
                var e = this, t = this.calculateLastDay(), a = t.lastDayInThisWeek, n = t.lastDayInThisMonth, r = this.getData("calendar"), o = r.curYear, c = r.curMonth, f = [];
                if (n - a >= 7) {
                    var s = this.updateCurrYearAndMonth("next");
                    o = s.Uyear, c = s.Umonth;
                    for (var l = a + 1; l <= a + 7; l++) f.push({
                        year: o,
                        month: c,
                        day: l,
                        week: v.dayOfWeek(o, c, l)
                    });
                } else {
                    for (var d = a + 1; d <= n; d++) f.push({
                        year: o,
                        month: c,
                        day: d,
                        week: v.dayOfWeek(o, c, d)
                    });
                    var u = this.updateCurrYearAndMonth("next");
                    o = u.Uyear, c = u.Umonth;
                    for (var b = 1; b <= 7 - (n - a); b++) f.push({
                        year: o,
                        month: c,
                        day: b,
                        week: v.dayOfWeek(o, c, b)
                    });
                }
                f = this.initSelectedDay(f);
                var h = this.updateYMWhenSwipeCalendarHasSelected(f), y = h.year, m = h.month;
                y && m && (o = y, c = m), this.setEnableAreaOnWeekMode(f), this.setData({
                    "calendar.curYear": o,
                    "calendar.curMonth": c,
                    "calendar.days": f
                }, function() {
                    (0, i.default)(e.Component).setDateStyle();
                });
            }
        }, {
            key: "calculatePrevWeekDays",
            value: function() {
                var e = this, t = this.calculateFirstDay().firstDayInThisWeek, a = this.getData("calendar"), n = a.curYear, r = a.curMonth, o = [];
                if (t - 7 > 0) {
                    var c = this.updateCurrYearAndMonth("prev");
                    n = c.Uyear, r = c.Umonth;
                    for (var f = t - 7; f < t; f++) o.push({
                        year: n,
                        month: r,
                        day: f,
                        week: v.dayOfWeek(n, r, f)
                    });
                } else {
                    for (var s = [], l = 1; l < t; l++) s.push({
                        year: n,
                        month: r,
                        day: l,
                        week: v.dayOfWeek(n, r, l)
                    });
                    var d = this.updateCurrYearAndMonth("prev");
                    n = d.Uyear, r = d.Umonth;
                    for (var u = v.thisMonthDays(n, r), b = u - Math.abs(t - 7); b <= u; b++) o.push({
                        year: n,
                        month: r,
                        day: b,
                        week: v.dayOfWeek(n, r, b)
                    });
                    o = o.concat(s);
                }
                o = this.initSelectedDay(o);
                var h = this.updateYMWhenSwipeCalendarHasSelected(o), y = h.year, m = h.month;
                y && m && (n = y, r = m), this.setEnableAreaOnWeekMode(o), this.setData({
                    "calendar.curYear": n,
                    "calendar.curMonth": r,
                    "calendar.days": o
                }, function() {
                    (0, i.default)(e.Component).setDateStyle();
                });
            }
        }, {
            key: "calculateDatesWhenJump",
            value: function(e, t, a) {
                var n = e.year, r = e.month, o = e.day, c = t.firstWeekDays, i = t.lastWeekDays, f = this.__dateIsInWeek({
                    year: n,
                    month: r,
                    day: o
                }, c), s = this.__dateIsInWeek({
                    year: n,
                    month: r,
                    day: o
                }, i);
                return f ? this.__calculateDatesWhenInFirstWeek(c, a) : s ? this.__calculateDatesWhenInLastWeek(i, a) : this.__calculateDates({
                    year: n,
                    month: r,
                    day: o
                }, a);
            }
        }, {
            key: "jump",
            value: function(e, t) {
                var a = this, n = e.year, o = e.month, c = e.day;
                return new Promise(function(e) {
                    if (c) {
                        var f = a.getCalendarConfig(), s = "Mon" === f.firstDayOfWeek, l = a.firstWeekInMonth(n, o, s), d = a.lastWeekInMonth(n, o, s), u = a.calculateDatesWhenJump({
                            year: n,
                            month: o,
                            day: c
                        }, {
                            firstWeekDays: l,
                            lastWeekDays: d
                        }, s);
                        u = u.map(function(e) {
                            var i = r({}, e);
                            return +i.year != +n || +i.month != +o || +i.day != +c || t || (i.choosed = !0), 
                            i = a.__setTodoWhenJump(i, f), f.showLunar && (i = a.__setSolarLunar(i)), f.highlightToday && (i = a.__highlightToday(i)), 
                            i;
                        }), a.setEnableAreaOnWeekMode(u);
                        var b = {
                            "calendar.days": u,
                            "calendar.curYear": n,
                            "calendar.curMonth": o,
                            "calendar.empytGrids": [],
                            "calendar.lastEmptyGrids": []
                        };
                        t || (b["calendar.selectedDay"] = u.filter(function(e) {
                            return e.choosed;
                        })), a.setData(b, function() {
                            (0, i.default)(a.Component).setDateStyle(), e({
                                year: n,
                                month: o,
                                date: c
                            });
                        });
                    }
                });
            }
        }, {
            key: "__setTodoWhenJump",
            value: function(e) {
                var t = r({}, e), a = this.getData("calendar"), n = a.todoLabels, o = void 0 === n ? [] : n, c = a.showLabelAlways, i = o.map(function(e) {
                    return "".concat(+e.year, "-").concat(+e.month, "-").concat(+e.day);
                }).indexOf("".concat(+t.year, "-").concat(+t.month, "-").concat(+t.day));
                if (-1 !== i) {
                    t.showTodoLabel = !!c || !t.choosed;
                    var f = o[i] || {};
                    t.showTodoLabel && f.todoText && (t.todoText = f.todoText);
                }
                return t;
            }
        }, {
            key: "__setSolarLunar",
            value: function(e) {
                var t = r({}, e);
                return t.lunar = b.default.solar2lunar(+t.year, +t.month, +t.day), t;
            }
        }, {
            key: "__highlightToday",
            value: function(e) {
                var t = r({}, e), a = v.todayDate(), n = +a.year == +t.year && +a.month == +t.month && +t.day == +a.date;
                return t.isToday = n, t;
            }
        }, {
            key: "__calculateDatesWhenInFirstWeek",
            value: function(e) {
                var t = n(e);
                if (t.length < 7) {
                    var a, r = t[0], o = r.year, c = r.month, i = 7 - t.length;
                    for (c > 1 ? (c -= 1, a = v.thisMonthDays(o, c)) : (c = 12, o -= 1, a = v.thisMonthDays(o, c)); i; ) t.unshift({
                        year: o,
                        month: c,
                        day: a,
                        week: v.dayOfWeek(o, c, a)
                    }), a -= 1, i -= 1;
                }
                return t;
            }
        }, {
            key: "__calculateDatesWhenInLastWeek",
            value: function(e) {
                var t = n(e);
                if (t.length < 7) {
                    var a = t[0], r = a.year, o = a.month, c = 7 - t.length, i = 1;
                    for (o > 11 ? (o = 1, r += 1) : o += 1; c; ) t.push({
                        year: r,
                        month: o,
                        day: i,
                        week: v.dayOfWeek(r, o, i)
                    }), i += 1, c -= 1;
                }
                return t;
            }
        }, {
            key: "__calculateDates",
            value: function(e, t) {
                var a = e.year, n = e.month, r = e.day, o = v.dayOfWeek(a, n, r), c = [ r - o, r + (6 - o) ];
                return t && (c = [ r + 1 - o, r + (7 - o) ]), (0, i.default)(this.Component).buildDate(a, n).slice(c[0] - 1, c[1]);
            }
        }, {
            key: "__dateIsInWeek",
            value: function(e, t) {
                return t.find(function(t) {
                    return +t.year == +e.year && +t.month == +e.month && +t.day == +e.day;
                });
            }
        }, {
            key: "__tipsWhenCanNotSwtich",
            value: function() {
                m.info("当前月份未选中日期下切换为周视图，不能明确该展示哪一周的日期，故此情况不允许切换");
            }
        } ]), a;
    }(l.default);
    t.default = function(e) {
        return new g(e);
    };
}, function(e, t, r) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    }), t.default = void 0;
    var i = h(r(3)), l = h(r(7)), d = h(r(0)), u = h(r(2)), b = r(1);
    function h(e) {
        return e && e.__esModule ? e : {
            default: e
        };
    }
    var y = new b.GetDate(), v = new b.Logger(), m = function(e) {
        o(r, e);
        var t = c(r);
        function r(e) {
            var a;
            return f(this, r), (a = t.call(this, e)).Component = e, a;
        }
        return s(r, [ {
            key: "getCalendarConfig",
            value: function() {
                return this.Component.config;
            }
        }, {
            key: "renderCalendar",
            value: function(e, t, a, n) {
                var r = this;
                return new Promise(function(o) {
                    var c = r.getCalendarConfig();
                    r.calculateEmptyGrids(e, t), r.calculateDays(e, t, a, n).then(function() {
                        var a = r.getData("calendar") || {}, n = a.todoLabels, f = a.specialStyleDates, s = a.enableDays, d = a.selectedDay;
                        n && n.find(function(a) {
                            return +a.month == +t && +a.year == +e;
                        }) && (0, l.default)(r.Component).setTodoLabels(), f && f.length && f.find(function(a) {
                            return +a.month == +t && +a.year == +e;
                        }) && (0, i.default)(r.Component).setDateStyle(f), s && s.length && s.find(function(a) {
                            var n = a.split("-");
                            return +n[1] == +t && +n[0] == +e;
                        }) && (0, i.default)(r.Component).enableDays(s), d && d.length && d.find(function(a) {
                            return +a.month == +t && +a.year == +e;
                        }) && c.mulit && (0, i.default)(r.Component).setSelectedDays(d), r.Component.firstRender ? o({
                            firstRender: !1
                        }) : o({
                            firstRender: !0
                        });
                    });
                });
            }
        }, {
            key: "calculateEmptyGrids",
            value: function(e, t) {
                this.calculatePrevMonthGrids(e, t), this.calculateNextMonthGrids(e, t);
            }
        }, {
            key: "calculatePrevMonthGrids",
            value: function(e, t) {
                var a = [], n = y.thisMonthDays(e, t - 1), r = y.firstDayOfWeek(e, t), o = this.getCalendarConfig() || {};
                if ("Mon" === o.firstDayOfWeek && (0 === r ? r = 6 : r -= 1), r > 0) {
                    for (var c = n - r, i = o.onlyShowCurrentMonth, f = this.getCalendarConfig().showLunar, s = n; s > c; s--) i ? a.push("") : a.push({
                        day: s,
                        lunar: f ? u.default.solar2lunar(e, t - 1, s) : null
                    });
                    this.setData({
                        "calendar.empytGrids": a.reverse()
                    });
                } else this.setData({
                    "calendar.empytGrids": null
                });
            }
        }, {
            key: "calculateExtraEmptyDate",
            value: function(e, t, a) {
                var n = 0;
                if (2 == +t) {
                    n += 7;
                    var r = y.dayOfWeek(e, t, 1);
                    "Mon" === a.firstDayOfWeek ? 1 == +r && (n += 7) : 0 == +r && (n += 7);
                } else {
                    var o = y.dayOfWeek(e, t, 1);
                    "Mon" === a.firstDayOfWeek ? 0 !== o && o < 6 && (n += 7) : o <= 5 && (n += 7);
                }
                return n;
            }
        }, {
            key: "calculateNextMonthGrids",
            value: function(e, t) {
                var a = [], n = y.thisMonthDays(e, t), r = y.dayOfWeek(e, t, n), o = this.getCalendarConfig() || {};
                "Mon" === o.firstDayOfWeek && (0 === r ? r = 6 : r -= 1);
                var c = 7 - (r + 1), i = o.onlyShowCurrentMonth, f = o.showLunar;
                i || (c += this.calculateExtraEmptyDate(e, t, o));
                for (var s = 1; s <= c; s++) i ? a.push("") : a.push({
                    day: s,
                    lunar: f ? u.default.solar2lunar(e, t + 1, s) : null
                });
                this.setData({
                    "calendar.lastEmptyGrids": a
                });
            }
        }, {
            key: "setSelectedDay",
            value: function(e, t, a) {
                var n = [], r = this.getCalendarConfig();
                if (r.noDefault) n = [], r.noDefault = !1; else {
                    var o = this.getData("calendar") || {}, c = this.getCalendarConfig().showLunar;
                    n = a ? [ {
                        year: e,
                        month: t,
                        day: a,
                        choosed: !0,
                        week: y.dayOfWeek(e, t, a),
                        lunar: c ? u.default.solar2lunar(e, t, a) : null
                    } ] : o.selectedDay;
                }
                return n;
            }
        }, {
            key: "__getDisableDateTimestamp",
            value: function() {
                var e, t = this.getCalendarConfig().disableMode || {}, a = t.date, n = t.type;
                if (a) {
                    var r = a.split("-");
                    if (r.length < 3) return v.warn("配置 disableMode.date 格式错误"), {};
                    e = (0, b.getDateTimeStamp)({
                        year: +r[0],
                        month: +r[1],
                        day: +r[2]
                    });
                }
                return {
                    disableDateTimestamp: e,
                    disableType: n
                };
            }
        }, {
            key: "resetDates",
            value: function() {
                this.setData({
                    "calendar.days": []
                });
            }
        }, {
            key: "calculateDays",
            value: function(e, t, r, o) {
                var c = this;
                return new Promise(function(f) {
                    c.resetDates();
                    var s = [], l = c.getData("calendar"), d = l.disableDays, u = void 0 === d ? [] : d, h = l.chooseAreaTimestamp, v = void 0 === h ? [] : h, m = l.selectedDay, g = void 0 === m ? [] : m;
                    s = (0, i.default)(c.Component).buildDate(e, t);
                    var p = g;
                    o || (p = c.setSelectedDay(e, t, r));
                    var D = p.map(function(e) {
                        return y.toTimeStr(e);
                    }), T = u.map(function(e) {
                        return y.toTimeStr(e);
                    }), w = a(v, 2), C = w[0], k = w[1];
                    s.forEach(function(e) {
                        var t = y.toTimeStr(e), a = (0, b.getDateTimeStamp)(e);
                        if (D.includes(t) && !o) {
                            if (e.choosed = !0, a > k || a < C) {
                                var n = p.findIndex(function(t) {
                                    return y.toTimeStr(t) === y.toTimeStr(e);
                                });
                                p.splice(n, 1);
                            }
                        } else C && k && a >= C && a <= k && !o && (e.choosed = !0, p.push(e));
                        T.includes(t) && (e.disable = !0);
                        var r = c.__getDisableDateTimestamp(), i = r.disableDateTimestamp, f = r.disableType, s = !1;
                        i && ("before" === f && a < i || "after" === f && a > i) && (s = !0), (s || c.__isDisable(a)) && (e.disable = !0, 
                        e.choosed = !1);
                    }), c.setData({
                        "calendar.days": s,
                        "calendar.selectedDay": n(p) || !1
                    }, function() {
                        f();
                    });
                });
            }
        }, {
            key: "__isDisable",
            value: function(e) {
                var t = this.getData("calendar"), a = t.enableArea, n = void 0 === a ? [] : a, r = t.enableDays, o = void 0 === r ? [] : r, c = t.enableAreaTimestamp, i = void 0 === c ? [] : c, f = !1, s = (0, 
                b.converEnableDaysToTimestamp)(o);
                return n.length && (s = (0, b.delRepeatedEnableDay)(o, n)), i.length ? (+i[0] > +e || +e > +i[1]) && !s.includes(+e) && (f = !0) : s.length && !s.includes(+e) && (f = !0), 
                f;
            }
        } ]), r;
    }(d.default);
    t.default = function(e) {
        return new m(e);
    };
}, function(e, a, r) {
    Object.defineProperty(a, "__esModule", {
        value: !0
    }), a.default = void 0;
    var i, l = (i = r(0)) && i.__esModule ? i : {
        default: i
    }, d = r(1), u = new d.Logger(), b = new d.GetDate(), h = function(e) {
        o(r, e);
        var a = c(r);
        function r(e) {
            var t;
            return f(this, r), (t = a.call(this, e)).Component = e, t;
        }
        return s(r, [ {
            key: "setTodoLabels",
            value: function(e) {
                var a = this;
                e && (this.Component.todoConfig = e);
                var r = this.getData("calendar");
                if (!r || !r.days) return u.warn("请等待日历初始化完成后再调用该方法");
                var o = n(r.days), c = r.curYear, i = r.curMonth, f = e || this.Component.todoConfig || {}, s = f.circle, l = f.dotColor, b = void 0 === l ? "" : l, h = f.pos, y = void 0 === h ? "bottom" : h, v = f.showLabelAlways, m = f.days, g = void 0 === m ? [] : m, p = r.todoLabels, D = void 0 === p ? [] : p, T = r.todoLabelPos, w = r.todoLabelColor, C = this.getTodoLabels({
                    year: c,
                    month: i
                }), k = g.filter(function(e) {
                    return +e.year == +c && +e.month == +i;
                });
                this.Component.weekMode && (k = g);
                var M, _ = C.concat(k), S = t(_);
                try {
                    var L = function() {
                        var e = M.value, t = void 0;
                        (t = a.Component.weekMode ? o.find(function(t) {
                            return +e.year == +t.year && +e.month == +t.month && +e.day == +t.day;
                        }) : o[e.day - 1]) && (t.showTodoLabel = !!v || !t.choosed, t.showTodoLabel && e.todoText && (t.todoText = e.todoText), 
                        e.color && (t.color = e.color));
                    };
                    for (S.s(); !(M = S.n()).done; ) L();
                } catch (e) {
                    S.e(e);
                } finally {
                    S.f();
                }
                var W = {
                    "calendar.days": o,
                    "calendar.todoLabels": (0, d.uniqueArrayByDate)(D.concat(g))
                };
                s || (y && y !== T && (W["calendar.todoLabelPos"] = y), b && b !== w && (W["calendar.todoLabelColor"] = b)), 
                W["calendar.todoLabelCircle"] = s || !1, W["calendar.showLabelAlways"] = v || !1, 
                this.setData(W);
            }
        }, {
            key: "deleteTodoLabels",
            value: function(e) {
                if (e instanceof Array && e.length) {
                    var t = this.filterTodos(e), a = this.getData("calendar"), n = a.days, r = a.curYear, o = a.curMonth, c = t.filter(function(e) {
                        return r === +e.year && o === +e.month;
                    });
                    n.forEach(function(e) {
                        e.showTodoLabel = !1;
                    }), c.forEach(function(e) {
                        n[e.day - 1].showTodoLabel = !n[e.day - 1].choosed;
                    }), this.setData({
                        "calendar.days": n,
                        "calendar.todoLabels": t
                    });
                }
            }
        }, {
            key: "clearTodoLabels",
            value: function() {
                var e = this.getData("calendar").days, t = [].concat(void 0 === e ? [] : e);
                t.forEach(function(e) {
                    e.showTodoLabel = !1;
                }), this.setData({
                    "calendar.days": t,
                    "calendar.todoLabels": []
                });
            }
        }, {
            key: "getTodoLabels",
            value: function(e) {
                var t = this.getData("calendar").todoLabels, a = void 0 === t ? [] : t;
                if (e) {
                    var n = e.year, r = e.month;
                    return a.filter(function(e) {
                        return +e.year == +n && +e.month == +r;
                    });
                }
                return a;
            }
        }, {
            key: "filterTodos",
            value: function(e) {
                var t = this.getData("calendar.todoLabels") || [], a = e.map(function(e) {
                    return b.toTimeStr(e);
                });
                return t.filter(function(e) {
                    return !a.includes(b.toTimeStr(e));
                });
            }
        }, {
            key: "showTodoLabels",
            value: function(e, t, a) {
                var n = this;
                e.forEach(function(e) {
                    if (n.Component.weekMode) t.forEach(function(n, r) {
                        if (+n.day == +e.day) {
                            var o = t[r];
                            o.hasTodo = !0, o.todoText = e.todoText, a && a.length && +a[0].day == +e.day && (o.showTodoLabel = !0);
                        }
                    }); else {
                        var r = t[e.day - 1];
                        if (!r) return;
                        r.hasTodo = !0, r.todoText = e.todoText, a && a.length && +a[0].day == +e.day && (t[a[0].day - 1].showTodoLabel = !0);
                    }
                });
            }
        } ]), r;
    }(l.default);
    a.default = function(e) {
        return new h(e);
    };
}, function(t, a, r) {
    var o, c = (o = r(5)) && o.__esModule ? o : {
        default: o
    }, i = r(1), f = function(e) {
        if (e && e.__esModule) return e;
        if (null === e || "object" != l(e) && "function" != typeof e) return {
            default: e
        };
        var t = function() {
            if ("function" != typeof WeakMap) return null;
            var e = new WeakMap();
            return function() {
                return e;
            }, e;
        }();
        if (t && t.has(e)) return t.get(e);
        var a = {}, n = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var r in e) if (Object.prototype.hasOwnProperty.call(e, r)) {
            var o = n ? Object.getOwnPropertyDescriptor(e, r) : null;
            o && (o.get || o.set) ? Object.defineProperty(a, r, o) : a[r] = e[r];
        }
        return a.default = e, t && t.set(e, a), a;
    }(r(9));
    var s = new i.Slide(), d = new i.Logger(), u = new i.GetDate();
    Component({
        options: {
            styleIsolation: "apply-shared",
            multipleSlots: !0
        },
        properties: {
            calendarConfig: {
                type: Object,
                value: {}
            }
        },
        data: {
            handleMap: {
                prev_year: "chooseYear",
                prev_month: "chooseMonth",
                next_month: "chooseMonth",
                next_year: "chooseYear"
            }
        },
        lifetimes: {
            attached: function() {
                this.initComp();
            },
            detached: function() {
                i.initialTasks.flag = "finished", i.initialTasks.tasks.length = 0;
            }
        },
        methods: {
            initComp: function() {
                var e = this.setDefaultDisableDate();
                this.setConfig(e);
            },
            setDefaultDisableDate: function() {
                var e = this.properties.calendarConfig || {};
                return e.disableMode && !e.disableMode.date && (e.disableMode.date = u.toTimeStr(u.todayDate())), 
                e;
            },
            setConfig: function(e) {
                var t = this;
                e.markToday && "string" == typeof e.markToday && (e.highlightToday = !0), e.theme = e.theme || "default", 
                this.weekMode = e.weekMode, this.setData({
                    calendarConfig: e
                }, function() {
                    (0, f.default)(t, e);
                });
            },
            chooseDate: function(e) {
                var t = e.currentTarget.dataset.type;
                t && this[this.data.handleMap[t]](t);
            },
            chooseYear: function(e) {
                var t = this.data.calendar, a = t.curYear, n = t.curMonth;
                if (!a || !n) return d.warn("异常：未获取到当前年月");
                if (this.weekMode) return console.warn("周视图下不支持点击切换年月");
                var r = +a, o = +n;
                "prev_year" === e ? r -= 1 : "next_year" === e && (r += 1), this.render(a, n, r, o);
            },
            chooseMonth: function(e) {
                var t = this.data.calendar, a = t.curYear, n = t.curMonth;
                if (!a || !n) return d.warn("异常：未获取到当前年月");
                if (this.weekMode) return console.warn("周视图下不支持点击切换年月");
                var r = +a, o = +n;
                "prev_month" === e ? (o -= 1) < 1 && (r -= 1, o = 12) : "next_month" === e && ((o += 1) > 12 && (r += 1, 
                o = 1)), this.render(a, n, r, o);
            },
            render: function(e, t, a, n) {
                f.whenChangeDate.call(this, {
                    curYear: e,
                    curMonth: t,
                    newYear: a,
                    newMonth: n
                }), this.setData({
                    "calendar.curYear": a,
                    "calendar.curMonth": n
                }), f.renderCalendar.call(this, a, n);
            },
            tapDayItem: function(e) {
                var t = e.currentTarget.dataset, a = t.idx, n = t.date, r = void 0 === n ? {} : n, o = r.day;
                if (!r.disable && o) {
                    var c = this.data.calendarConfig || this.config || {}, i = c.multi, s = c.chooseAreaMode;
                    i ? f.whenMulitSelect.call(this, a) : s ? f.whenChooseArea.call(this, a) : f.whenSingleSelect.call(this, a), 
                    this.setData({
                        "calendar.noDefault": !1
                    });
                }
            },
            doubleClickToToday: function() {
                this.config.multi || this.weekMode || (void 0 === this.count ? this.count = 1 : this.count += 1, 
                this.lastClick ? (new Date().getTime() - this.lastClick < 500 && this.count >= 2 && f.jump.call(this), 
                this.count = void 0, this.lastClick = void 0) : this.lastClick = new Date().getTime());
            },
            calendarTouchstart: function(e) {
                var t = e.touches[0], a = t.clientX, n = t.clientY;
                this.slideLock = !0, this.setData({
                    "gesture.startX": a,
                    "gesture.startY": n
                });
            },
            handleSwipe: function(t) {
                var a = "calendar.leftSwipe", n = "next_month", r = "next_week";
                if ("right" === t && (a = "calendar.rightSwipe", n = "prev_month", r = "prev_week"), 
                this.setData(e({}, a, 1)), this.currentYM = (0, f.getCurrentYM)(), this.weekMode) return this.slideLock = !1, 
                this.currentDates = (0, f.getCalendarDates)(), "prev_week" === r ? (0, c.default)(this).calculatePrevWeekDays() : "next_week" === r && (0, 
                c.default)(this).calculateNextWeekDays(), this.onSwipeCalendar(r), void this.onWeekChange(r);
                this.chooseMonth(n), this.onSwipeCalendar(n);
            },
            calendarTouchmove: function(e) {
                var t = this.data.gesture, a = this.properties.calendarConfig.preventSwipe;
                this.slideLock && !a && (s.isLeft(t, e.touches[0]) && (this.handleSwipe("left"), 
                this.slideLock = !1), s.isRight(t, e.touches[0]) && (this.handleSwipe("right"), 
                this.slideLock = !1));
            },
            calendarTouchend: function(e) {
                this.setData({
                    "calendar.leftSwipe": 0,
                    "calendar.rightSwipe": 0
                });
            },
            onSwipeCalendar: function(e) {
                this.triggerEvent("onSwipe", {
                    directionType: e,
                    currentYM: this.currentYM
                });
            },
            onWeekChange: function(e) {
                this.triggerEvent("whenChangeWeek", {
                    current: {
                        currentYM: this.currentYM,
                        dates: n(this.currentDates)
                    },
                    next: {
                        currentYM: (0, f.getCurrentYM)(),
                        dates: (0, f.getCalendarDates)()
                    },
                    directionType: e
                }), this.currentDates = null, this.currentYM = null;
            }
        }
    });
}, function(e, t, a) {
    Object.defineProperty(t, "__esModule", {
        value: !0
    }), t.getCurrentYM = L, t.getSelectedDay = W, t.cancelSelectedDates = A, t.jump = O, 
    t.setTodoLabels = Y, t.deleteTodoLabels = E, t.clearTodoLabels = x, t.getTodoLabels = P, 
    t.disableDay = I, t.enableArea = j, t.enableDays = G, t.setSelectedDays = U, t.getCalendarConfig = q, 
    t.setCalendarConfig = F, t.getCalendarDates = R, t.chooseDateArea = N, t.setDateStyle = Z, 
    t.switchView = X, t.default = t.calculateNextWeekDays = t.calculatePrevWeekDays = t.whenMulitSelect = t.whenChooseArea = t.whenSingleSelect = t.renderCalendar = t.whenChangeDate = void 0;
    var r = b(a(3)), o = b(a(5)), c = b(a(7)), i = b(a(0)), f = b(a(6)), s = b(a(4)), d = b(a(2)), u = a(1);
    function b(e) {
        return e && e.__esModule ? e : {
            default: e
        };
    }
    var h = {}, y = new u.Logger(), v = new u.GetDate();
    function m(e) {
        return e && (h = (0, u.getComponent)(e)), h;
    }
    function g(e, t) {
        return m(t), new i.default(h).getData(e);
    }
    function p(e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {};
        return new i.default(h).setData(e, t);
    }
    var D = {
        renderCalendar: function(e, t, a) {
            return (0, u.isComponent)(this) && (h = this), new Promise(function(n, r) {
                (0, f.default)(h).renderCalendar(e, t, a).then(function() {
                    var r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    if (!r.firstRender) return n({
                        year: e,
                        month: t,
                        date: a
                    });
                    H((0, u.getCurrentPage)()), h.triggerEvent("afterCalendarRender", h), h.firstRender = !0, 
                    u.initialTasks.flag = "finished", u.initialTasks.tasks.length && u.initialTasks.tasks.shift()(), 
                    n({
                        year: e,
                        month: t,
                        date: a
                    });
                }).catch(function(e) {
                    r(e);
                });
            });
        },
        whenChangeDate: function(e) {
            var t = e.curYear, a = e.curMonth, n = e.newYear, r = e.newMonth;
            h.triggerEvent("whenChangeMonth", {
                current: {
                    year: t,
                    month: a
                },
                next: {
                    year: n,
                    month: r
                }
            });
        },
        whenMulitSelect: function(e) {
            (0, u.isComponent)(this) && (h = this);
            var t = g().calendar, a = void 0 === t ? {} : t, n = a.days, r = a.todoLabels, o = (0, 
            s.default)(h).getCalendarConfig(), c = a.selectedDay, i = void 0 === c ? [] : c, f = n[e];
            if (f) {
                if (f.choosed = !f.choosed, f.choosed) {
                    f.cancel = !1, g("calendar").showLabelAlways && f.showTodoLabel ? f.showTodoLabel = !0 : f.showTodoLabel = !1, 
                    o.takeoverTap || i.push(f);
                } else {
                    f.cancel = !0;
                    var l = v.toTimeStr(f);
                    i = i.filter(function(e) {
                        return l !== v.toTimeStr(e);
                    }), r && r.forEach(function(e) {
                        l === v.toTimeStr(e) && (f.showTodoLabel = !0);
                    });
                }
                if (o.takeoverTap) return h.triggerEvent("onTapDay", f);
                p({
                    "calendar.days": n,
                    "calendar.selectedDay": i
                }), D.afterTapDay(f, i);
            }
        },
        whenSingleSelect: function(e) {
            (0, u.isComponent)(this) && (h = this);
            var t = g().calendar, a = void 0 === t ? {} : t, r = a.days, o = a.selectedDay, i = void 0 === o ? [] : o, f = a.todoLabels, l = [], d = r[e];
            if (d) {
                var b = n(i).pop() || {}, y = r[0] || {}, v = y.month, m = y.year, T = (0, s.default)(h).getCalendarConfig();
                if (T.takeoverTap) return h.triggerEvent("onTapDay", d);
                if (D.afterTapDay(d), T.inverse || b.day !== d.day) {
                    r.forEach(function(e, t) {
                        +e.day == +b.day && (r[t].choosed = !1);
                    }), f && (l = f.filter(function(e) {
                        return +e.year === m && +e.month === v;
                    })), (0, c.default)(h).showTodoLabels(l, r, i);
                    var w = {
                        "calendar.days": r
                    };
                    b.day !== d.day ? (b.choosed = !1, d.choosed = !0, a.showLabelAlways && d.showTodoLabel || (d.showTodoLabel = !1), 
                    w["calendar.selectedDay"] = [ d ]) : T.inverse && (d.choosed && (d.showTodoLabel && a.showLabelAlways ? d.showTodoLabel = !0 : d.showTodoLabel = !1), 
                    w["calendar.selectedDay"] = []), T.weekMode && (w["calendar.curYear"] = d.year, 
                    w["calendar.curMonth"] = d.month), p(w);
                }
            }
        },
        gotoSetContinuousDates: function(e, t) {
            return N([ "" + v.toTimeStr(e), "" + v.toTimeStr(t) ]);
        },
        timeRangeHelper: function(e, t) {
            var a, n, r = (0, u.getDateTimeStamp)(e), o = t[0], c = t.length;
            return c > 1 && (a = t[c - 1], n = (0, u.getDateTimeStamp)(a)), {
                endDate: a,
                startDate: o,
                currentDateTimestamp: r,
                endDateTimestamp: n,
                startTimestamp: (0, u.getDateTimeStamp)(o)
            };
        },
        calculateDateRange: function(e, t) {
            var a = this.timeRangeHelper(e, t), n = a.endDate, r = a.startDate, o = a.currentDateTimestamp, c = a.endDateTimestamp, i = a.startTimestamp, f = [], s = t.length, l = t.filter(function(t) {
                return v.toTimeStr(t) === v.toTimeStr(e);
            });
            return 2 === s && l.length ? f = [ e, e ] : (o >= i && c && o <= c ? f = s / 2 > t.findIndex(function(t) {
                return v.toTimeStr(t) === v.toTimeStr(e);
            }) ? [ e, n ] : [ r, e ] : o < i ? f = [ e, n ] : o > i && (f = [ r, e ]), f);
        },
        chooseAreaWhenExistArea: function(e, t) {
            return new Promise(function(a, r) {
                var o = D.calculateDateRange(e, v.sortDates(t));
                D.gotoSetContinuousDates.apply(D, n(o)).then(function(t) {
                    a(t), D.afterTapDay(e);
                }).catch(function(t) {
                    r(t), D.afterTapDay(e);
                });
            });
        },
        chooseAreaWhenHasOneDate: function(e, t, a) {
            return new Promise(function(r, o) {
                var c = a || t[0], i = [ c, e ], f = (0, u.getDateTimeStamp)(e);
                (0, u.getDateTimeStamp)(c) > f && (i = [ e, c ]), D.gotoSetContinuousDates.apply(D, n(i)).then(function(t) {
                    r(t), D.afterTapDay(e);
                }).catch(function(t) {
                    o(t), D.afterTapDay(e);
                });
            });
        },
        whenChooseArea: function(e) {
            var t = this;
            return new Promise(function(a, r) {
                if ((0, u.isComponent)(t) && (h = t), !h.weekMode) {
                    var o = g("calendar"), c = o.days, f = void 0 === c ? [] : c, l = o.selectedDay, d = o.lastChoosedDate, b = f[e];
                    if (!b.disable) return (0, s.default)(h).getCalendarConfig().takeoverTap ? h.triggerEvent("onTapDay", b) : void (l && l.length > 1 ? D.chooseAreaWhenExistArea(b, l).then(function(e) {
                        a(e);
                    }).catch(function(e) {
                        r(e);
                    }) : d || l && 1 === l.length ? D.chooseAreaWhenHasOneDate(b, l, d).then(function(e) {
                        a(e);
                    }).catch(function(e) {
                        r(e);
                    }) : (f.forEach(function(e) {
                        +e.day == +b.day ? e.choosed = !0 : e.choosed = !1;
                    }), new i.default(h).setData({
                        "calendar.days": n(f),
                        "calendar.lastChoosedDate": b
                    })));
                }
            });
        },
        afterTapDay: function(e, t) {
            (0, s.default)(h).getCalendarConfig().multi ? h.triggerEvent("afterTapDay", {
                currentSelected: e,
                selectedDates: t
            }) : h.triggerEvent("afterTapDay", e);
        },
        jumpToToday: function() {
            return new Promise(function(e, t) {
                var a = v.todayDate(), n = a.year, r = a.month, o = a.date, c = v.todayTimestamp(), i = (0, 
                s.default)(h).getCalendarConfig();
                p({
                    "calendar.curYear": n,
                    "calendar.curMonth": r,
                    "calendar.selectedDay": [ {
                        year: n,
                        day: o,
                        month: r,
                        choosed: !0,
                        lunar: i.showLunar ? d.default.solar2lunar(n, r, o) : null
                    } ],
                    "calendar.todayTimestamp": c
                }), D.renderCalendar(n, r, o).then(function() {
                    e({
                        year: n,
                        month: r,
                        date: o
                    });
                }).catch(function() {
                    t("jump failed");
                });
            });
        }
    }, T = D.whenChangeDate;
    t.whenChangeDate = T;
    var w = D.renderCalendar;
    t.renderCalendar = w;
    var C = D.whenSingleSelect;
    t.whenSingleSelect = C;
    var k = D.whenChooseArea;
    t.whenChooseArea = k;
    var M = D.whenMulitSelect;
    t.whenMulitSelect = M;
    var _ = D.calculatePrevWeekDays;
    t.calculatePrevWeekDays = _;
    var S = D.calculateNextWeekDays;
    function L(e) {
        return m(e), {
            year: g("calendar.curYear"),
            month: g("calendar.curMonth")
        };
    }
    function W() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0;
        m(t);
        var a = q(), n = g("calendar.selectedDay") || [];
        return e.lunar && !a.showLunar ? v.convertLunar(n) : n;
    }
    function A(e, t) {
        m(t);
        var a = g("calendar") || {}, n = a.days, r = void 0 === n ? [] : n, o = a.selectedDay, c = void 0 === o ? [] : o;
        if (e && e.length) {
            var i = e.map(function(e) {
                return "".concat(+e.year, "-").concat(+e.month, "-").concat(+e.day);
            }), f = c.filter(function(e) {
                return !i.includes("".concat(+e.year, "-").concat(+e.month, "-").concat(+e.day));
            });
            r.forEach(function(e) {
                i.includes("".concat(+e.year, "-").concat(+e.month, "-").concat(+e.day)) && (e.choosed = !1);
            }), p({
                "calendar.days": r,
                "calendar.selectedDay": f
            });
        } else r.forEach(function(e) {
            e.choosed = !1;
        }), p({
            "calendar.days": r,
            "calendar.selectedDay": []
        });
    }
    function O(e, t, a, n) {
        return new Promise(function(r, c) {
            m(n);
            var i = (g("calendar") || {}).selectedDay, f = void 0 === i ? [] : i, s = (g("calendarConfig") || {}).weekMode, l = f[0] || {}, d = l.year, b = l.month, T = l.day;
            if (+d != +e || +b != +t || +T != +a) {
                if (s) {
                    var w = !1;
                    if (!e || !t || !a) {
                        var C = v.todayDate();
                        e = C.year, t = C.month, a = C.date, w = !0;
                    }
                    return function(e, t) {
                        var a = e.year, n = e.month, r = e.day;
                        return new Promise(function(e, c) {
                            (0, o.default)(h).jump({
                                year: +a,
                                month: +n,
                                day: +r
                            }, t).then(function(t) {
                                e(t);
                            }).catch(function(e) {
                                c(e);
                            });
                        });
                    }({
                        year: e,
                        month: t,
                        day: a
                    }, w).then(function(e) {
                        r(e);
                    }).catch(function(e) {
                        c(e);
                    }), void H((0, u.getCurrentPage)());
                }
                e && t ? function(e) {
                    var t = e.year, a = e.month, n = e.day;
                    return new Promise(function(e, r) {
                        if ("number" != typeof +t || "number" != typeof +a) return y.warn("jump 函数年月日参数必须为数字");
                        var o = v.todayTimestamp();
                        p({
                            "calendar.curYear": +t,
                            "calendar.curMonth": +a,
                            "calendar.todayTimestamp": o
                        }, function() {
                            D.renderCalendar(+t, +a, +n).then(function(t) {
                                e(t);
                            }).catch(function(e) {
                                r(e);
                            });
                        });
                    });
                }({
                    year: e,
                    month: t,
                    day: a
                }).then(function(e) {
                    r(e);
                }).catch(function(e) {
                    c(e);
                }) : D.jumpToToday().then(function(e) {
                    r(e);
                }).catch(function(e) {
                    c(e);
                });
            }
        });
    }
    function Y(e, t) {
        m(t), (0, c.default)(h).setTodoLabels(e);
    }
    function E(e, t) {
        m(t), (0, c.default)(h).deleteTodoLabels(e);
    }
    function x(e) {
        m(e), (0, c.default)(h).clearTodoLabels();
    }
    function P() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0;
        m(t);
        var a = q(), n = (0, c.default)(h).getTodoLabels() || [];
        return e.lunar && !a.showLunar ? v.convertLunar(n) : n;
    }
    function I() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], t = arguments.length > 1 ? arguments[1] : void 0;
        m(t), (0, r.default)(h).disableDays(e);
    }
    function j() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], t = arguments.length > 1 ? arguments[1] : void 0;
        m(t), (0, r.default)(h).enableArea(e);
    }
    function G() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], t = arguments.length > 1 ? arguments[1] : void 0;
        m(t), (0, r.default)(h).enableDays(e);
    }
    function U(e, t) {
        m(t), (0, r.default)(h).setSelectedDays(e);
    }
    function q(e) {
        return m(e), (0, s.default)(h).getCalendarConfig();
    }
    function F(e, t) {
        if (m(t), !e || 0 === Object.keys(e).length) return y.warn("setCalendarConfig 参数必须为非空对象");
        var a = q();
        return new Promise(function(t, n) {
            (0, s.default)(h).setCalendarConfig(e).then(function(n) {
                t(n);
                var r = a.disableMode || {}, o = r.date, c = r.type, i = e.disableMode || {}, f = i._date;
                if (c !== i._type || o !== f) {
                    var s = L();
                    O(s.year, s.month);
                }
            }).catch(function(e) {
                n(e);
            });
        });
    }
    function R() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = arguments.length > 1 ? arguments[1] : void 0;
        m(t);
        var a = q(), n = g("calendar.days", t) || [];
        return e.lunar && !a.showLunar ? v.convertLunar(n) : n;
    }
    function N(e, t) {
        return m(t), (0, r.default)(h).chooseArea(e);
    }
    function Z(e, t) {
        e && (m(t), (0, r.default)(h).setDateStyle(e));
    }
    function X() {
        for (var e = arguments.length, t = new Array(e), a = 0; a < e; a++) t[a] = arguments[a];
        return new Promise(function(e, a) {
            var n = t[0];
            if (!t[1]) return (0, o.default)(h).switchWeek(n).then(e).catch(a);
            "string" == typeof t[1] ? (m(t[1]), (0, o.default)(h).switchWeek(n, t[2]).then(e).catch(a)) : "object" == l(t[1]) && ("string" == typeof t[2] && m(t[1]), 
            (0, o.default)(h).switchWeek(n, t[1]).then(e).catch(a));
        });
    }
    function H(e) {
        e.calendar = {
            jump: O,
            switchView: X,
            disableDay: I,
            enableArea: j,
            enableDays: G,
            chooseDateArea: N,
            getCurrentYM: L,
            getSelectedDay: W,
            cancelSelectedDates: A,
            setDateStyle: Z,
            setTodoLabels: Y,
            getTodoLabels: P,
            deleteTodoLabels: E,
            clearTodoLabels: x,
            setSelectedDays: U,
            getCalendarConfig: q,
            setCalendarConfig: F,
            getCalendarDates: R
        };
    }
    function B(e, t) {
        u.initialTasks.flag = "process", (h = e).config = t, function(e) {
            var t = [ "日", "一", "二", "三", "四", "五", "六" ];
            "Mon" === e && (t = [ "一", "二", "三", "四", "五", "六", "日" ]), p({
                "calendar.weeksCh": t
            });
        }(t.firstDayOfWeek), function(e) {
            if (h.firstRenderWeekMode = !0, e && "string" == typeof e) {
                var t = e.split("-");
                if (t.length < 3) return y.warn("配置 jumpTo 格式应为: 2018-4-2 或 2018-04-02");
                O(+t[0], +t[1], +t[2]);
            } else e || p({
                "config.noDefault": !0
            }), O();
        }(t.defaultDay), y.tips("使用中若遇问题请反馈至 https://github.com/treadpit/wx_calendar/issues ✍️");
    }
    t.calculateNextWeekDays = S, t.default = function(e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if ("process" === u.initialTasks.flag) return u.initialTasks.tasks.push(function() {
            B(e, t);
        });
        B(e, t);
    };
} ]);





