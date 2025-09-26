import { defineStore, acceptHMRUpdate } from 'pinia'

export const useStore = defineStore('store', {
	state: () => {
		return {
			count: 0,
			user: null as any,
			theme: 'light' as 'light' | 'dark',
		}
	},
	getters: {
		double: state => state.count * 2,
		isLoggedIn: state => !!state.user,
	},
	actions: {
		increment() {
			this.count++
		},
		setUser(user: any) {
			this.user = user
		},
		setTheme(theme: 'light' | 'dark') {
			this.theme = theme
		},
		// SSR 数据预取
		async fetchData() {
			// 模拟异步数据获取
			return new Promise(resolve => {
				setTimeout(() => {
					this.count = 42
					resolve(true)
				}, 100)
			})
		},
	},
})

if (import.meta.hot) {
	import.meta.hot.accept(acceptHMRUpdate(useStore, import.meta.hot))
}
