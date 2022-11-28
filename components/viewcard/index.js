// components/viewcard/index.js
const app = getApp()

Component({
	/**
	 * 组件的属性列表
	 */
	properties: {
		course: {
			type: Object,
			value: { "lessonid": 280712, "classlevel": 2, "lessonno": 28, "lessonname": "L2-28-My Clothes-4", "cclassid": 22768783, "tstatus": 0, "classid": 33355, "clessonid": 64015777, "starttime": 1568376000, "endtime": 1568377800, "teacherid": 2861, "version": 1, "svrtype": 1, "classtype": 2, "classgroupid": 1143, "lessonday": "09-13", "lessontime": "20:00", "lessonweek": "周五", "classtype_org": null, "resetcomplete": 1, "total": null, "compnum": 1, "complete": 1, "precomplete": 1, "ycompnum": 1, "displayidx": 1, "teacher": null, "lessoncover": "/huiben/lesson/L2/My%20Clothes-4-B/cover.jpg", "childLesson": null, "examLesson": null }
		},
		navi: {
			type: String,
			value: 'checkpointlist'
		}
	},

	/**
	 * 组件的初始数据
	 */
	data: {
		completed_weiwancheng: "/static/comp_weiwancheng.png",
		completed_yiwancheng: "/static/comp_yiwancheng.png",
		completed_lock: "/static/lock.png",
		lesson_star_light: "/static/lesson-star-light.png",
		lesson_star_dark: "/static/lesson-star.png",

		checkpointlist: "/pages/checkpointlist/index",
		lessontask: "/pages/prereview/lessontask/index",

		course: null,
		navi: undefined
	},

	/**
	 * 组件的方法列表
	 */
	methods: {
		catchtap() {
			wx.navigateTo({
				url: this.data[this.data.navi],
				success: (res) => {
					res.eventChannel.emit('coursePassOn', this.data.course)
				}
			})
		}
	},
	lifetimes: {
		ready() {
			// debugger
			this.setData({
				date: new Date(Number(this.data.course.starttime + '000')).toLocaleString().replace(/^(\d+)\/(\d+)\/(\d+)(.+?\d+:\d+):\d+$/, '$1-$2-$3 $4'),
				content_img: app.url(this.data.course.lessoncover)
			})
		}
	}
})







