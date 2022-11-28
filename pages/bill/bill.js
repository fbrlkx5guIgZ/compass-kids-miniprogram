const app = getApp()
Page({
    data: {
        date: "",
        billbody: null,
        billcode: null,
        billmoney: null,
        billuser: null,
        billphone: null,
        billmail: null,
        billremarks: null
    },
    onLoad: function(l) {
        var a = l.id;
        if (a) {
            var e = app.globalData.token || null;
            if (e) {
                var i = e.userenname, t = e.user, n = e.userid;
                this.setData({
                    id: a,
                    billuser: i,
                    billphone: t,
                    token: n
                });
            } else wx.navigateTo({
                
            });
        } else wx.navigateBack();
    },
    onShow: function() {
        var l = this, a = this.data.id;
        app.request({
            url: "https://api.example.com/Vapp/Indent/getIndentInfo",
            data: {
                id: a
            },
            success: function(a) {
                if (200 != a.statusCode) return wx.showToast({
                    title: "请重试……",
                    icon: "none"
                }), void wx.navigateBack();
                var e = a.data.indentinfo, i = e.indentdate, t = e.smoney;
                l.setData({
                    date: i,
                    billmoney: t
                });
            }
        });
    },
    onHide: function() {},
    onUnload: function() {},
    billbodyChange: function(l) {
        console.log(l);
        var a = l.detail.value;
        this.setData({
            billbody: a
        });
    },
    billcodeChange: function(l) {
        console.log(l);
        var a = l.detail.value;
        this.setData({
            billcode: a
        });
    },
    billphoneChange: function(l) {
        console.log(l);
        var a = l.detail.value;
        this.setData({
            billphone: a
        });
    },
    billmailChange: function(l) {
        console.log(l);
        var a = l.detail.value;
        this.setData({
            billmail: a
        });
    },
    billremarksChange: function(l) {
        console.log(l);
        var a = l.detail.value;
        this.setData({
            billremarks: a
        });
    },
    billsubmit: function() {
        var l = this.data.id, a = this.data.userid, e = this.data.billbody, i = this.data.billmoney, t = this.data.billuser, n = this.data.billphone, o = this.data.billmail, s = this.data.billremarks;
        this.data.date;
        if (e && i && t && n && o) {
            var d = {
                indentid: l,
                token: a,
                billbody: e,
                billcode: "个人",
                billuser: t,
                billphone: n,
                billmail: o
            };
            s && (d.billremarks = s), console.log(d), app.request({
                url: "https://api.example.com/Vapp/Bill/addBillApply",
                data: d,
                success: function(l) {
                    200 == l.statusCode ? wx.showToast({
                        title: "申请成功",
                        icon: "success",
                        duration: 3e3
                    }) : wx.showToast({
                        title: l.data.err,
                        icon: "none",
                        duration: 3e3
                    });
                }
            });
        } else wx.showToast({
            title: "请完整填写信息",
            icon: "none",
            duration: 3e3
        });
    }
});



