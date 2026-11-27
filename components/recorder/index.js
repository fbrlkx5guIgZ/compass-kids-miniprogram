// components/recorder/index.js
const recorderManager = wx.getRecorderManager()
const app = getApp()

Component({
    /**
     * 组件的属性列表
     */
    properties: {
        tempFileApi: String
    },

    /**
     * 组件的初始数据
     */
    data: {
        is_clock: false,
        audioCtx: wx.createInnerAudioContext('myAudio')
    },

    /**
     * 组件的方法列表
     */
    methods: {
        tip() {
            wx.showToast({
                title: '使用说明：按住按钮开始录音。松手录制结束，自动提交。上滑可以取消录制。单段录音时长最多30秒。重录会覆盖之前提交的录音。',
                icon: 'none',
                duration: 10 * 1000
            })
        },
        recording() {
            // wx.showToast({
            //     title: 'recording',
            //     icon: 'none',
            //     duration: 30 * 1000
            // })
        },
        handleRecordStart: function (e) {
            this.setData({
                is_clock: true, //长按时应设置为true，为可发送状态
                startPoint: e.touches[0], //记录触摸点的坐标信息
            })
            this.triggerEvent('start')
            this.recording()
            //设置录音参数
            const options = {
                duration: 10000,
                sampleRate: 16000,
                numberOfChannels: 1,
                encodeBitRate: 48000,
                format: 'mp3'
            }
            //开始录音
            recorderManager.start(options);
        },
        handleRecordStop: function (e) {
            recorderManager.stop() //结束录音
            this.triggerEvent('stop')
            wx.hideToast()
            //此时先判断是否需要发送录音
            if (this.data.is_clock == true) {
                var that = this
                //对停止录音进行监控
                recorderManager.onStop((res) => {
                    //对录音时长进行判断，少于2s的不进行发送，并做出提示
                    if (res.duration < 500) {
                        that.tip()
                    } else {
                        const audioCtx = wx.createInnerAudioContext()
                        audioCtx.src = '/static/right.mp3'
                        audioCtx.play()
                        // debugger
                        //进行语音发送
                        that.setData({
                            tempFileApi: res.tempFilePath
                        })
                        that.triggerEvent('over', res)
                        //上传录制的音频
                        wx.uploadFile({
                            url: app.url('/Rubbish/uploadVoices'),
                            filePath: res.tempFilePath,
                            name: 'voice',
                            success: function (event) {
                                wx.hideLoading()
                                // debugger
                                if (event.statusCode == 200) {
                                    var datas = JSON.parse(event.data);
                                    if (datas.status == 0) {
                                        wx.hideLoading()
                                        if (datas.result) {
                                            that.setData({
                                                detail: datas.result.list
                                            })
                                        } else {
                                            wx.showToast({
                                                title: '如此聪明伶俐的我居然会词穷，我要喊我父亲大人送我去深造~',
                                                icon: 'none',
                                                duration: 2000
                                            })
                                        }
                                    } else {
                                        wx.showToast({
                                            title: datas.msg,
                                            icon: 'none',
                                            duration: 2000
                                        })
                                    }
                                }
                            },
                            fail: () => {}
                        })
                    }
                })
            }
        },
        handleTouchMove: function (e) {
            //计算距离，当滑动的垂直距离大于25时，则取消发送语音
            if (this.data.is_clock && Math.abs(e.touches[e.touches.length - 1].clientY - this.data.startPoint.clientY) > 75) {
                // debugger
                this.setData({
                    is_clock: false //设置为不发送语音
                })
                wx.showLoading({
                    title: '取消录音',
                    icon: 'loading',
                    duration: 30 * 1000
                })
            } else if (!this.data.is_clock && Math.abs(e.touches[e.touches.length - 1].clientY - this.data.startPoint.clientY) < 75) {
                this.setData({
                    is_clock: true //设置为不发送语音
                })
                this.recording()
            }
        }
    },
    lifetimes: {
        attached() {
            this.data.audioCtx.src = '/static/right.mp3'
        }
    }
})

