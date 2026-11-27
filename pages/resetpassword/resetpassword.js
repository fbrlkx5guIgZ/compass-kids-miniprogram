const app = getApp()
Page({
    data: { resetUserUrl: 'https://www.compass-kids.com/Vapp/User/resetUserAction', user: '', phoneCode: '', phoneAuthorized: false, phoneDisplay: '', passwd: '', submitting: false },
    onLoad(options) { this.setData({ user: decodeURIComponent(options.user || '') }) },
    getPhoneNumber(e) {
        if (e.detail.errMsg !== 'getPhoneNumber:ok' || !e.detail.code) {
            wx.showToast({ title: '需要授权手机号才能重置密码', icon: 'none' })
            return
        }
        this.setData({ phoneCode: e.detail.code, phoneAuthorized: true, phoneDisplay: '手机号已授权' })
    },
    passwordInput(e) { this.setData({ passwd: e.detail.value }) },
    submitReset() {
        const { user, passwd, phoneCode } = this.data
        if (!phoneCode) return wx.showToast({ title: '请先授权手机号', icon: 'none' })
        if (!passwd) return wx.showToast({ title: '请输入新密码', icon: 'none' })
        if (this.data.submitting) return
        this.setData({ submitting: true })
        wx.login({ success: login => app.request({ url: this.data.resetUserUrl, data: { user: user.trim(), passwd, phoneCode, code: login.code }, success: res => { if (String(res.statusCode) === '0') { const token = res.data.userid; app.globalData.token = token; wx.setStorageSync('token', token); wx.showToast({ title: '密码已重置', icon: 'success' }); setTimeout(() => wx.switchTab({ url: '/pages/mylesson/mylesson' }), 500) } else wx.showToast({ title: res.statusCode === '1' ? '手机号未注册' : '重置失败，请检查手机号授权', icon: 'none' }) }, fail: () => wx.showToast({ title: '网络异常，请稍后重试', icon: 'none' }), complete: () => this.setData({ submitting: false }) }), fail: () => { this.setData({ submitting: false }); wx.showToast({ title: '获取登录凭证失败', icon: 'none' }) } })
    }
})
