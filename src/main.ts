import { createApp as createVueApp } from 'vue'
import '@/assets/styles/reset.scss'
import '@/assets/styles/common.scss'
import 'ant-design-vue/dist/reset.css'
import App from './App.vue'
import { createSSRRouter } from '@/router'
import { createPinia } from 'pinia'
import $api from '@/service/requestList'

import 'virtual:svg-icons-register'
import allGlobalComponents from '@/global/allGlobalComponents'

import { createSSRI18n, $i18n } from '@/global/i18n'

// 创建应用实例的工厂函数
export function createApp() {
	const app = createVueApp(App)
	const pinia = createPinia()
	const router = createSSRRouter()
	const i18n = createSSRI18n()

	app.use(i18n)
	app.use(pinia)
	app.use(allGlobalComponents)

	app.config.globalProperties.$api = $api
	app.config.globalProperties.$t = $i18n

	app.use(router)

	return { app, router, pinia, i18n }
}

// 客户端渲染
if (typeof window !== 'undefined') {
	const { app } = createApp()
	app.mount('#app')
}
