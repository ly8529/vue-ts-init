import axios, { AxiosInstance } from 'axios'
import { useRouter } from 'vue-router'
import { handelError } from './handleError'
import AxRequestError from './error'
import { getProcessEnv } from '@/global/env'

function createRequestInstance(url: string): AxiosInstance {
	const instance = axios.create({
		timeout: 1000 * 60 * 10,
		withCredentials: false,
		baseURL: `${url}/`,
	})
	return instance
}
//创建一个axios实例
const request = createRequestInstance(getProcessEnv('APP_API_BASE') || '')

// 仅在客户端读取 token，服务端返回空字符串以避免 SSR 崩溃
const getToken = () => {
	if (typeof window === 'undefined') return ''
	try {
		return (window as any).localStorage?.token || ''
	} catch {
		return ''
	}
}
//请求拦截器
request.interceptors.request.use(config => {
	const token = getToken()
	const headers = config.headers || {}
	//@ts-ignore
	config.headers = {
		...headers,
		Authorization: `${headers.Authorization || token || ''}`,
		language: 'zh', //适用于多语言环境,
	}
	return config
})

export function noAuthAction() {
	// SSR 环境不做路由跳转，避免在服务端触发 `useRouter()` 错误
	if (typeof window === 'undefined') return
	const router = useRouter()
	//退出登录
	router.push({
		name: 'login',
	})
}

//响应拦截器
request.interceptors.response.use(undefined, (err: AxRequestError) => {
	err = handelError(err)
	if (err.isUnAuthorized) {
		noAuthAction()
	}
	//其他错误处理

	return Promise.reject(err)
})

export default request
