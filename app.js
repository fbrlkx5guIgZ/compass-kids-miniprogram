// app.js
App({
    onLaunch() {
        // wx.getSetting({
        //     success: (res) => {
        //         res.authSetting["scope.userInfo"]
        //     }
        // })
    },
    onShow() {
        // const update_man = wx.getUpdateManager()
        // update_man.onCheckForUpdate((res) => {
        //     console.log(res)
        // })
        // update_man.onUpdateReady(() => {
        //     update_man.applyUpdate()
        // })
        // update_man.onUpdateFailed(() => { })

        wx.setInnerAudioOption && wx.setInnerAudioOption({
            mixWithOther: false,
            obeyMuteSwitch: true,
            speakerOn: true
        })

        wx.setKeepScreenOn && wx.setKeepScreenOn({
            keepScreenOn: false
        })

        wx.getSystemInfo({
            success: (sys_inf) => {
                const model = sys_inf.model
                if (- 1 != model.search("iPhone X") && -1 != model.search("iPhone 11") && -1 != model.search("iPhone 11 Pro Max")) {
                    this.globalData.isIphonex = true
                }
            }
        })
    },
    globalData: {
        userInfo: null,
        isIphonex: false,
        // base: 'https://api.example.com',
        base: "http://localhost:80",
        token: wx.getStorageSync("token") || '',
        admin: wx.getStorageSync('admin') || false
    },
    url(path) {
        if (path.match('http')) {
            return path
        }
        else {
            return this.globalData.base + path
        }
    },
    request(obj) {
      obj.data = Object.assign(obj.data, {
          token: this.globalData.token
      })
      wx.request(obj)
  }
})







