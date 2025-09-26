import { createApp } from './main'

const { app, router, pinia, i18n } = createApp()

// 等待路由器准备就绪
router.isReady().then(() => {
	// 挂载应用程序
	app.mount('#app')
})

// 客户端状态恢复
if (window.__INITIAL_STATE__) {
	pinia.state.value = window.__INITIAL_STATE__
}

// 客户端语言恢复
if (window.__INITIAL_I18N__) {
	i18n.global.locale.value = window.__INITIAL_I18N__
}

// 声明全局类型
declare global {
	interface Window {
		__INITIAL_STATE__: any
		__INITIAL_I18N__: string
	}
}
