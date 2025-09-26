import { createI18n } from 'vue-i18n'
import en from './en'
import zh from './zh'
import { SystemLang } from '@/global/enum'

// 获取默认语言的函数，支持 SSR
function getDefaultLang(): SystemLang {
	// 服务端渲染时使用默认语言
	if (typeof window === 'undefined') {
		return SystemLang.ZH
	}

	const localLang = localStorage.getItem('SYSTEM_LANG')

	let curSystemLang
	if (localLang) {
		curSystemLang = ['zh', 'zh-cn'].includes(localLang) ? SystemLang.ZH : SystemLang.EN
	}

	return curSystemLang || (['zh', 'zh-cn'].includes(window.navigator.language.toLocaleLowerCase()) ? SystemLang.ZH : SystemLang.EN)
}

const messages = {
	en,
	zh,
}

// 创建 i18n 实例的工厂函数
export function createSSRI18n() {
	return createI18n({
		messages,
		locale: getDefaultLang(),
		fallbackLocale: SystemLang.EN,
		legacy: false, // 使用 Composition API 模式
	})
}

const i18n = createSSRI18n()

export function setCurSystemLang(curSystemLang: SystemLang) {
	i18n.global.locale.value = curSystemLang
}

export const curLang = i18n.global.locale

export const $i18n = i18n.global.t.bind(i18n.global)

export default i18n
