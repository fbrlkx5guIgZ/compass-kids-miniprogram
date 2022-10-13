var defineProperty = Object.defineProperty
const app = getApp()

Page({
	data: {
		getStartLessonListApi: "/Vapp/Lesson/getStartLessonList",
		getEndLessonListApi: "/Vapp/Lesson/getEndLessonList",
		getElCmpListApi: "/Vapp/Lesson/getEndLessonCmpflg",
		gotoClassApi: "/Vapp/Lesson/getReplayLessonUrl",
		getReplayApi: "/Vapp/Lesson/getReplayLessonUrl",
		startExamAPI: "/Vapp/Exam/startExamNew",
		getMonthLessonListApi: "/Vapp/Lesson/getMonthLessonList",
		getLessonBookApi: "/Vapp/Lesson/getLessonBook",
		checkReportApi: "/Vapp/Exam/checkReport",
		StartLessonList: [],
		EndLessonList: [],
		isEmpty: false,
		displayitem: 0,
		displayyx: true,
		displayfx: true,
		searchString: "",
		showChkInDrct: false,
		showDateSeletor: false,
		selecteddate: "",
		today: "",
		isspuser: false, // 是否是SP用户
		page: 1, // 当前页码
		calendar: null, // 日历组件实例

		calendarConfig: {
			multi: false,
			theme: "default",
			inverse: true,
			highlightToday: true,
			takeoverTap: false,
			preventSwipe: false,
			firstDayOfWeek: "Mon",
			onlyShowCurrentMonth: false,
			showHandlerOnWeekMode: true,
			disableMode: {
				type: "after"
			}
		}
	},
	loadPage(page, mode = 'insert') { //加载课程列表
		if (page < 1) { //如果页码小于1，则设置为1
			page = 1
		}
		if (this.data.page == page && mode == 'insert') { //如果当前页码和传入的页码相同，并且是插入模式，则不加载
			return
		}

		this.setData({
			page //设置当前页码
		})
		wx.showLoading({ //显示加载提示
			title: "加载中……"
		})
		Promise.all([ //获取结束课程列表和开始课程列表 要求两个请求都完成
			new Promise((resolve, reject) => { //获取结束课程列表
				app.request({
					url: app.url(this.data.getEndLessonListApi),
					data: {
						token: app.globalData.token,
						limit: 1,
						page,
						searchString: this.data.searchString
					},
					success: (res) => {
						resolve(res)
					},
					fail: (res) => {
						wx.hideLoading() //隐藏加载提示
						wx.stopPullDownRefresh() //停止下拉刷新
						wx.showToast({
							title: "网络异常，请稍后再试",
							icon: "none"
						})
						reject(res)
					}
				})
			}),
			new Promise((resolve, reject) => { //获取开始课程列表
				app.request({
					url: app.url(this.data.getStartLessonListApi),
					data: {
						token: app.globalData.token,
						limit: 1,
						page,
						searchString: this.data.searchString
					},
					success: (res) => {
						resolve(res)
					},
					fail: (res) => {
						wx.hideLoading() //隐藏加载提示
						wx.stopPullDownRefresh() //停止下拉刷新
						wx.showToast({
							title: "网络异常，请稍后再试",
							icon: "none"
						})
						reject(res)
					}
				});
			})
		]).then((value) => { //处理获取到的课程列表数据 共2个Promise
			wx.hideLoading()
			wx.stopPullDownRefresh() //停止下拉刷新
			//共2个Promise的结果 数据在结果的data.datalist中
			const [EndLessonList, StartLessonList] = value.map(
				(res) => res.data.datalist || [] //如果没有数据则返回空数组
			)
			if (EndLessonList.length == 0 && StartLessonList.length == 0) { //如果没有课程数据
				this.setData({
					isEmpty: true,
					EndLessonList: [],
					StartLessonList: []
				})
				wx.showToast({
					title: "暂无课程",
					icon: "none"
				})
				return
			} else {
				this.setData({
					isEmpty: false
				})
			}

			if (this.data.displayitem == 0) { //如果当前显示的是结束课程
				this.setData({
					displayfx: true,
					displayyx: false
				})
			} else if (this.data.displayitem == 1) { //如果当前显示的是开始课程
				this.setData({
					displayfx: false,
					displayyx: true
				})
			}

			if (mode == 'insert') { //插入模式
				this.setData({
					EndLessonList: this.data.EndLessonList.concat(EndLessonList),
					StartLessonList: this.data.StartLessonList.concat(StartLessonList)
				})
			}
			else if (mode == 'set') { //覆盖模式
				this.setData({
					EndLessonList,
					StartLessonList
				})
			}
		})
	},
	onLoad() {//第1页，覆盖模式
		this.setData({
			today: new Date().toLocaleString().replace(/^(\d+)\/(\d+)\/(\d+).+?\d+:\d+:\d+$/, '$1-$2-$3'),
		})
		this.loadPage(1, 'set') //加载第1页数据
	},
	onPullDownRefresh() {//第1页，覆盖模式
		this.loadPage(1, 'set')
		try {
			this.calendar.clearTodoLabels()
			this.calendar.jump()
		} catch (error) { } // 清除日历标记并跳转到今天
	},
	onReachBottom() {
		this.setData(//下一页，插入模式
			{
				page: this.data.page + 1
			}
		)
		console.log("加载下一页数据", this.data.page)
		this.loadPage(this.data.page, 'insert') //加载下一页数据
	},
	pbactive: function (e) { // 切换页面
		var t = e.currentTarget.dataset.index, // 切换到的页面索引
			s = true, a = true; // 默认显示结束课程和开始课程
		1 == e.currentTarget.dataset.ltype ? a = false : // 如果是开始课程
			s = false, // 如果是结束课程
			this.setData({ // 设置页面数据
				displayitem: t,
				displayyx: s,
				displayfx: a
			});
	},
	onShareAppMessage: function (e) {
		return {
			title: "我的闯关"
		};
	},
	searchInput: function (e) { // 搜索输入事件
		var t = e.detail.value;
		this.setData({
			searchString: t
		});
	},
	searchConfirm: function () { // 搜索确认事件
		var that = this
		const t = this.data.searchString.trim(); // 获取搜索字符串
		if (t) {
			wx.showLoading({
				title: "加载中……",
				mask: true
			});
			app.request({ // 发起请求获取结束课程列表
				// 使用app.url获取API地址
				// 这里的app.url是一个函数，返回API的完整URL
				url: app.url(this.data.getEndLessonListApi),
				data: {
					limit: 1,
					page: 1,
					searchString: t
				},
				success: function (t) {
					wx.hideLoading();
					var s = t.data.datalist;
					that.setData({
						EndLessonList: s
					});
				},
				fail: function () {
					wx.hideLoading();
				}
			});
		} else { // 如果搜索字符串为空
			wx.showToast({
				title: "请输入搜索内容",
				icon: "error",
			});
		}
	},
	gotoCheckPoint: function (e) {
		if (!this.data.isspuser) {
			wx.showLoading({
				title: "加载中……",
				mask: true
			});
			var t = e.currentTarget.dataset.id, s = e.currentTarget.dataset.isprelesson;
			if (1 == s) var a = this.data.StartLessonList; else a = this.data.EndLessonList;
			wx.setStorageSync("lessoninfo", a[t]);
			var i = e.currentTarget.dataset.classtype, n = e.currentTarget.dataset.classlevel, o = e.currentTarget.dataset.lessonno, r = e.currentTarget.dataset.lessontype, l = e.currentTarget.dataset.starttime, d = e.currentTarget.dataset.classid, c = e.currentTarget.dataset.lessonid, g = e.currentTarget.dataset.cclassid, u = e.currentTarget.dataset.clessonid, h = e.currentTarget.dataset.precomplete, p = e.currentTarget.dataset.displayidx, w = e.currentTarget.dataset.version;
			wx.getStorageSync("zread_userid");
			debugger
			app.request({
				url: app.url(this.data.getLessonBookApi),
				data: {
					classtype: i,
					classlevel: n,
					lessonno: o,
					starttime: l,
					classid: d,
					version: w
				},
				header: {
					"content-type": "application/json",
					"Content-Type": "application/x-www-form-urlencoded"
				},
				method: "POST",
				success: function (e) {
					wx.hideLoading(), console.log(e.data);
					var t = "/pages/prereview/pages/checkpointlist?classtype=" + i + "&classlevel=" + n + "&lessontype=" + r + "&lessonno=" + o + "&starttime=" + l + "&classid=" + d + "&lessonid=" + c + "&cclassid=" + g + "&clessonid=" + u + "&precomplete=" + h + "&isprelesson=" + s + "&version=" + w + "&displayidx=" + p;
					wx.navigateTo({
						url: t
					});
				},
				fail: function () {
					wx.hideLoading(), wx.showToast({
						title: "网络开小差啦，请稍后再试哦",
						icon: "none"
					});
				}
			});
		}
	},
	gotoVirLesson: function (e) {
		var t = e.currentTarget.dataset.taskid, s = e.currentTarget.dataset.lessonname, a = e.currentTarget.dataset.lessontype, i = e.currentTarget.dataset.lessonno, n = e.currentTarget.dataset.classtype, o = e.currentTarget.dataset.classlevel, r = e.currentTarget.dataset.lessonid, l = e.currentTarget.dataset.pflg, d = e.currentTarget.dataset.starttime, c = "/pages/prereview/pages/lessontask/lessontask?&lessontype=" + a + "&lessonno=" + i + "&classtype=" + n + "&classlevel=" + o + "&lessonid=" + r + "&taskid=" + t + "&pflg=" + l + "&title=" + s + "&starttime=" + d + "&ishwurl=" + e.currentTarget.dataset.ishwurl + "&version=" + e.currentTarget.dataset.version;
		new Date().getTime() < 1e3 * (parseInt(d) + 1800) ? wx.showToast({
			title: "直播课结束后才可以进行哦",
			icon: "none"
		}) : wx.navigateTo({
			url: c
		});
	},
	gotoExamLesson: function (e) {
		var t = e.currentTarget.dataset.examid, s = e.currentTarget.dataset.compflg, a = e.currentTarget.dataset.examday, i = e.currentTarget.dataset.lessonid
		if (0 == s) app.request({
			url: app.url(this.data.startExamAPI),
			method: "POST",
			data: {
				examid: t,
				userid: n
			},
			header: {
				"content-type": "application/x-www-form-urlencoded"
			},
			success: function (e) {
				if (200 == e.data.code) {
					var s = e.data.data.exam_result_id, a = e.data.data.partsList, n = {
						examid: t,
						lessonid: i,
						examresultid: s
					};
					return wx.setStorageSync("examInfo", n), wx.setStorageSync("exampartList", a), void wx.navigateTo({
						url: "/pages/index/examlist/examlist?examid=" + t + "&examresultid=" + s
					});
				}
				wx.showToast({
					title: e.data.msg,
					icon: "none",
					duration: 2e3
				});
			}
		}); else {
			var r = e.currentTarget.dataset.examresultid;
			wx.showLoading({
				title: "加载中……"
			}), app.request({
				url: app.url(checkReportApi),
				method: "POST",
				header: {
					"content-type": "application/x-www-form-urlencoded"
				},
				data: {
					examid: t,
					userid: n,
					examday: a
				},
				success: function (e) {
					if (wx.hideLoading(), 200 != e.data.code) wx.showModal({
						title: "提示",
						content: e.data.err,
						showCancel: false,
						confirmText: "我知道了",
						confirmColor: "#1edd14"
					}); else {
						var s = e.data.data;
						wx.navigateTo({
							url: "/pages/index/examcheck/examcheck?examid=" + t + "&examresultid=" + r + "&rid=" + s
						});
					}
				},
				fail: function () {
					wx.hideLoading();
				}
			});
		}
	},
	gotoEntAssLesson: function (e) {
		var t = e.currentTarget.dataset.state, s = e.currentTarget.dataset.compflg, a = e.currentTarget.dataset.id;
		t > 1 ? 1 != s ? wx.showModal({
			title: "提示",
			content: "专业测评老师正在批阅，等会儿再来看看吧。",
			showCancel: false,
			confirmText: "我知道了",
			confirmColor: "#1edd14"
		}) : wx.navigateTo({
			url: "/pages/index/examreportdetail/examreportdetail?id=" + a + "&type=2"
		}) : wx.navigateTo({
			url: "/pages/levelassessment/levelassessment"
		});
	},
	gotointerecord: function () {
		wx.navigateTo({
			url: "/pages/index/interecord"
		});
	},
	showDateSelector() {
		const e = this
		const show = this.data.showDateSeletor;
		if (!show) {
			var s = this.calendar.getCurrentYM(), a = s.year + "-" + s.month
			app.request({
				url: app.url(this.data.getMonthLessonListApi),
				data: {
					nowshowdate: a
				},
				success: function (t) {
					if (200 == t.data.code) {
						for (var s = t.data.list, a = [], i = 0; i < s.length; i++) {
							var n = {};
							n.year = s[i].year, n.month = s[i].month, n.day = s[i].day, n.color = s[i].color,
								a.push(n);
						}
						e.calendar.setTodoLabels({
							pos: "bottom",
							dotColor: "purple",
							circle: false,
							showLabelAlways: true,
							days: a
						});
					}
				}
			});
		}
		this.setData({
			showDateSeletor: !show
		});
	},
	compDateSeletor: function () {
		for (var e = this, t = this.calendar.getSelectedDay(), s = 0; s < t.length; s++) var a = t[s].year + "-" + t[s].month + "-" + t[s].day;
		if (a) {
			wx.showLoading({
				title: "加载中……"
			});
			app.request({
				url: app.url(this.data.getEndLessonListApi),
				data: {
					page: 1,
					limit: 1,
					selecteddate: a
				},
				success: function (t) {
					wx.hideLoading();
					var s = t.data.datalist;
					e.setData({
						EndLessonList: s,
						showDateSeletor: false,
						selecteddate: a
					});
				},
				fail: function () {
					wx.hideLoading();
				}
			});
		} else wx.showToast({
			icon: "none",
			title: "请选择课节日期"
		});
	},
	whenChangeMonth: function (e) {
		var t = this, s = e.detail.next.year + "-" + e.detail.next.month
		app.request({
			url: app.url(this.data.getMonthLessonListApi),
			data: {
				nowshowdate: s
			},
			success: function (e) {
				if (200 == e.data.code) {
					for (var s = e.data.list, a = [], i = 0; i < s.length; i++) {
						var n = {};
						n.year = s[i].year, n.month = s[i].month, n.day = s[i].day, n.color = s[i].color,
							a.push(n);
					}
					t.calendar.setTodoLabels({
						pos: "bottom",
						dotColor: "purple",
						circle: false,
						showLabelAlways: true,
						days: a
					});
				}
			}
		});
	},
	dateSelectorToday: function () {
		this.calendar.jump();
	}
});
