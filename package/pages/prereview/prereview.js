const app = getApp()
Page({
  data: {
    getPartListAPI: "https://www.compass-kids.com/Vapp/Prereview/getPrereviewResourceNew",
    addPrereviewLockAPI: "https://www.compass-kids.com/Vapp/Prereview/addPrereviewLock",
    preIsFinishedAPI: "https://www.compass-kids.com/Vapp/Prereview/preIsFinished",
    sign: 1,
    scrollLeft: 0,
    videoCurrent: 0
  },
  onLoad: function (e) {
    null != e.classtype && null != e.classlevel && null != e.lessonno && "" != e.lessontype || wx.navigateBack();
    var t = e.classtype,
      s = e.classlevel,
      a = e.lessonno,
      o = e.lessontype,
      n = e.starttime,
      i = e.classid,
      r = null != e.lessonid ? e.lessonid : 0;
    if (1 == o) var d = "预习";
    else if (2 == o) d = "复习";
    this.setData({
      classtype: t,
      classlevel: s,
      lessonno: a,
      lessontype: o,
      starttime: n,
      classid: i,
      lessonid: r,
      titleText: d
    });
  },
  onReady: function () {},
  onShow: function () {
    var e = this.data.classtype,
      t = this.data.classlevel,
      s = this.data.lessonno,
      a = this.data.lessontype,
      o = this.data.starttime,
      n = this.data.classid,
      i = this.data.lessonid,
      r = app.globalData.token,
      d = this.data.getPartListAPI,
      l = wx.getStorageSync("zread_userid"),
      c = this.data.addPrereviewLockAPI,
      u = this;
    app.request({
      url: d,
      method: "POST",
      data: {
        classtype: e,
        classlevel: t,
        lessonno: s,
        lessontype: a,
        starttime: o,
        classid: n,
        lessonid: i,
        token:app.globalData.token,
        book_userid: l
      },
      header: {
        "content-type": "application/x-www-form-urlencoded"
      },
      success: function (o) {
        if (200 == o.statusCode) {
          var n = o.data.count;
          u.addPrereviewLock(i, s, e, t, a, 0, n, c), wx.removeStorageSync("partList"), wx.setStorageSync("partList", o.data.partList);
          var r = 580 * o.data.index;
          r += "rpx", u.setData({
            partList: o.data.partList,
            count: o.data.count,
            lock: o.data.lock,
            scrollLeft: r
          });
        } else wx.showToast({
          title: "正在制作中",
          icon: "none",
          duration: 2e3
        }), setTimeout(function () {
          wx.navigateBack();
        }, 2e3);
      }
    });
  },
  onHide: function () {},
  onUnload: function () {},
  onPullDownRefresh: function () {},
  onReachBottom: function () {},
  onShareAppMessage: function () {},
  scroll: function (e) {
    var t = this.data.count,
      s = e.detail.scrollLeft,
      a = (e.detail.scrollWidth - 25 * (t - 1)) / t,
      o = Math.round(s / a) + 1;
    this.setData({
      sign: o
    });
  },
  goAnwser: function (e) {
    var t = !0,
      s = e.currentTarget.dataset.id,
      a = this.data.lessontype,
      o = this.data.classtype,
      n = this.data.classlevel,
      i = this.data.lessonno,
      r = this.data.lessonid,
      d = this.data.lock;
    if (1 == e.currentTarget.dataset.type || null == e.currentTarget.dataset.type)
      if (e.currentTarget.dataset.isnew) {
        var l = e.currentTarget.dataset.url,
          c = e.currentTarget.dataset.isfull,
          u = e.currentTarget.dataset.iscanprogress;
        0 == d[s + 1] && (u = !0);
        var p = "/package/pages/prerevideo/prerevideo?index=" + s + "&lessontype=" + a + "&lessonno=" + i + "&classtype=" + o + "&classlevel=" + n + "&videourl=" + l + "&lessonid=" + r + "&isfull=" + c + "&iscanprogress=" + u;
      } else p = "/package/pages/prerepage/prerepage?index=" + s + "&lessontype=" + a + "&lessonno=" + i + "&classtype=" + o + "&classlevel=" + n + "&lessonid=" + r + "&videourl=" + (l = e.currentTarget.dataset.url);
    else if (2 == e.currentTarget.dataset.type) {
      var w = e.currentTarget.dataset.partid;
      p = "/package/pages/prereviewexam/prereviewexam?index=" + s + "&lessontype=" + a + "&lessonno=" + i + "&classtype=" + o + "&classlevel=" + n + "&lessonid=" + r + "&exam_id=" + e.currentTarget.dataset.examid + "&part_id=" + w;
    } else if (3 == e.currentTarget.dataset.type) {
      var h = e.currentTarget.dataset.bookid,
        v = e.currentTarget.dataset.srctype,
        g = (p = "/package/pages/listenbook/listenbook?index=" + s + "&lessontype=" + a + "&lessonno=" + i + "&classtype=" + o + "&classlevel=" + n + "&islesson=" + e.currentTarget.dataset.islesson + "&lessonid=" + r + "&srctype=" + v + "&bookid=" + h,
          wx.getStorageSync("zread_userid"));
      app.request({
        url: "https://www.compass-kids.com/Vbook/Book/addReadingAction",
        data: {
          bookid: h,
          token: g
        },
        header: {
          "Content-type": "application/json",
          "Content-Type": "application/x-www-form-urlencoded"
        },
        method: "POST",
        success: function (e) {
          200 != e.statusCode && "201" != e.statusCode && (console.log(e), t = !1, wx.showToast({
            title: "请稍后再试。",
            icon: "none",
            duration: 1500
          }));
        }
      });
    } else if (4 == e.currentTarget.dataset.type) p = "/package/pages/recordbook/recordbook?index=" + s + "&lessontype=" + a + "&lessonno=" + i + "&classtype=" + o + "&classlevel=" + n + "&lessonid=" + r + "&bookid=" + (h = e.currentTarget.dataset.bookid);
  },
  makeimage: function (e) {
    var t = this,
      s = wx.getStorageSync("zread_userid"),
      a = e.currentTarget.dataset.examid,
      o = e.currentTarget.dataset.type,
      n = e.currentTarget.dataset.bookid;
    if (2 == o) wx.showLoading({
      title: "图片保存中"
    }), app.request({
      url: "https://www.compass-kids.com/Vbook/Challenge/getSumCardPhoto",
      data: {
        token: s,
        examid: a
      },
      header: {
        "content-type": "application/json",
        "Content-Type": "application/x-www-form-urlencoded"
      },
      method: "POST",
      success: function (e) {
        console.log(e.data);
        var s = e.data.path + "?v=1.0";
        t.generatePhoto(s);
      }
    });
    else if (4 == o) {
      wx.showLoading({
        title: "保存到相册中…"
      });
      app.request({
        url: "https://www.compass-kids.com/Vbook/Savephoto/getRecordPhoto",
        data: {
          opusid: "",
          bookid: n,
          token: s
        },
        header: {
          "content-type": "application/json",
          "Content-Type": "application/x-www-form-urlencoded"
        },
        method: "POST",
        success: function (e) {
          if (200 == e.statusCode) {
            var t = e.data.path,
              s = Date.parse(new Date());
            t = t + "?v=" + s, wx.downloadFile({
              url: t,
              success: function (e) {
                wx.saveImageToPhotosAlbum({
                  filePath: e.tempFilePath,
                  success: function (e) {
                    wx.hideLoading(), setTimeout(function () {
                      wx.previewImage({
                        current: t,
                        urls: [t]
                      });
                    }, 1500), wx.showToast({
                      title: "已保存到手机相册，\n快分享到朋友圈吧。",
                      icon: "none",
                      duration: 2e3
                    });
                  }
                });
              }
            });
          } else wx.showToast({
            title: e.data.message,
            icon: "none",
            duration: 2e3
          });
        }
      });
    }
  },
  savePhoto: function () {
    wx.showLoading({
      title: "保存到相册中…"
    });
    app.request({
      url: "https://www.compass-kids.com/Vbook/Savephoto/getRecordPhoto",
      data: {
        opusid: "",
        days: days,
        score: score
      },
      header: {
        "content-type": "application/json",
        "Content-Type": "application/x-www-form-urlencoded"
      },
      method: "POST",
      success: function (e) {
        if (200 == e.statusCode) {
          var t = e.data.path,
            s = Date.parse(new Date());
          t = t + "?v=" + s, wx.downloadFile({
            url: t,
            success: function (e) {
              wx.saveImageToPhotosAlbum({
                filePath: e.tempFilePath,
                success: function (e) {
                  wx.hideLoading(), setTimeout(function () {
                    wx.previewImage({
                      current: t,
                      urls: [t]
                    });
                  }, 1500), wx.showToast({
                    title: "已保存到手机相册，\n快分享到朋友圈吧。",
                    icon: "none",
                    duration: 2e3
                  });
                }
              });
            }
          });
        } else wx.showToast({
          title: e.data.message,
          icon: "none",
          duration: 2e3
        });
      }
    });
  },
  generatePhoto: function (e) {
    wx.downloadFile({
      url: e,
      success: function (t) {
        wx.saveImageToPhotosAlbum({
          filePath: t.tempFilePath,
          success: function (t) {
            wx.hideLoading(), setTimeout(function () {
              wx.previewImage({
                current: e,
                urls: [e]
              });
            }, 1500), wx.showToast({
              title: "保存成功，快分享到朋友圈吧",
              icon: "none",
              duration: 2e3
            });
          }
        });
      }
    });
  },
  addPrereviewLock: function (e, t, s, a, o, n, i, r) {
    var d = app.globalData.token;
    app.request({
      url: r,
      data: {
        token: d,
        lessonno: t,
        classtype: s,
        level: a,
        type: o,
        lessonid: e,
        lock: n,
        count_lock: i
      },
      success: function (e) {
        200 != e.statusCode && wx.showToast({
          title: "关卡写入失败，请重试",
          icon: "none",
          duration: 2e3
        });
      }
    });
  },
  videoend: function () {
    var e = this.data.lessontype,
      t = this.data.lessonno,
      s = this.data.classtype,
      a = this.data.classlevel,
      o = this.data.index + 1,
      n = this.data.addPrereviewLockAPI,
      i = this.data.count;
    this.addPrereviewLock(t, s, a, e, o, i, n), this.setData({
      prerevideo_play: !1
    }), this.onShow();
  },
  closevideo: function () {
    var e = this;
    wx.showModal({
      title: "提示",
      content: "关闭视频无法完成关卡哦",
      success: function (t) {
        if (t.confirm) {
          e.setData({
            prerevideo_play: !1
          });
        } else t.cancel;
      }
    });
  },
  videotimechange: function (e) {
    var t = this.data.videoCurrent;
    if (1 != this.data.videoflg) {
      var s = e.detail.currentTime;
      s - t > 3 ? (this.setData({
        videoflg: 1
      }), this.videoContext.seek(t), this.videoContext.play(), this.setData({
        videoflg: 0
      })) : (t = s, this.setData({
        videoCurrent: t,
        videoflg: 0
      }));
    }
  },
  videoClick: function () {
    var e = this.data.videostatus;
    e ? (this.videoContext.pause(), e = !1, this.setData({
      videostatus: e
    })) : (this.videoContext.play(), e = !0, this.setData({
      videostatus: e
    }));
  },
  gotoSign: function () {
    var e = this.data.lessonno,
      t = app.globalData.token,
      s = this.data.classtype,
      a = this.data.classlevel,
      o = this.data.lessontype,
      n = this.data.lessonid,
      i = this.data.preIsFinishedAPI;
    app.request({
      url: i,
      data: {
        token: t,
        lessonno: e,
        classtype: s,
        classlevel: a,
        lessontype: o,
        lessonid: n
      },
      success: function (t) {
        200 == t.statusCode ? "-1" == t.data.lock ? wx.navigateTo({
          url: "/package/pages/prereviewend/prereviewend?lessonno=" + e + "&classtype=" + s + "&classlevel=" + a + "&lessontype=" + o
        }) : wx.showToast({
          title: "关卡未完成",
          icon: "none",
          duration: 2e3
        }) : wx.showToast({
          title: "服务异常，请重试。",
          icon: "none",
          duration: 2e3
        });
      }
    });
  },
  gotoWrongPart: function () {
    var e = this.data.lessonno,
      t = app.globalData.token,
      s = this.data.classtype,
      a = this.data.classlevel,
      o = this.data.lessontype,
      n = this.data.lessonid,
      i = this.data.preIsFinishedAPI,
      r = this.data.partList;
    app.request({
      url: i,
      data: {
        token: t,
        lessonno: e,
        classtype: s,
        classlevel: a,
        lessontype: o,
        lessonid: n
      },
      success: function (e) {
        if (200 == e.statusCode)
          if ("-1" == e.data.lock) {
            for (var t = 0; t < r.length; t++)
              if (2 == r[t].type) {
                var s = r[t].examid;
                break;
              }
            wx.navigateTo({
              url: "/package/pages/examsum/examsum?exam_id=" + s
            });
          } else wx.showToast({
            title: "关卡未完成",
            icon: "none",
            duration: 2e3
          });
        else wx.showToast({
          title: "服务异常，请重试。",
          icon: "none",
          duration: 2e3
        });
      }
    });
  }
});