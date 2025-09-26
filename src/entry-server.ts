import { renderToString } from 'vue/server-renderer'
import { createApp } from './main'

export async function render(url: string, manifest: Record<string, string[]> = {}) {
	const { app, router, i18n, pinia } = await createApp()

	// 设置服务器端路由器的位置
	await router.push(url)
	await router.isReady()

	// 传递路由数据到状态管理
	const state = pinia.state.value

	// 渲染应用程序
	const ctx: any = {}
	const html = await renderToString(app, ctx)

	// 预加载指令
	const preloadLinks = renderPreloadLinks(ctx.modules, manifest)

	return {
		html,
		preloadLinks,
		state,
		i18n: i18n.global.locale.value,
	}
}

function renderPreloadLinks(modules: Set<string>, manifest: Record<string, string[]>) {
	let links = ''
	const seen = new Set()
	modules.forEach(id => {
		const files = manifest[id]
		if (files) {
			files.forEach(file => {
				if (!seen.has(file)) {
					seen.add(file)
					const filename = file.split('/').pop()
					if (manifest[filename]) {
						for (const depFile of manifest[filename]) {
							links += renderPreloadLink(depFile)
						}
					}
					links += renderPreloadLink(file)
				}
			})
		}
	})
	return links
}

function renderPreloadLink(file: string) {
	if (file.endsWith('.js')) {
		return `<link rel="modulepreload" crossorigin href="${file}">`
	} else if (file.endsWith('.css')) {
		return `<link rel="stylesheet" href="${file}">`
	} else if (file.endsWith('.woff')) {
		return ` <link rel="preload" href="${file}" as="font" type="font/woff" crossorigin>`
	} else if (file.endsWith('.woff2')) {
		return ` <link rel="preload" href="${file}" as="font" type="font/woff2" crossorigin>`
	} else if (file.endsWith('.gif')) {
		return ` <link rel="preload" href="${file}" as="image" type="image/gif">`
	} else if (file.endsWith('.jpg') || file.endsWith('.jpeg')) {
		return ` <link rel="preload" href="${file}" as="image" type="image/jpeg">`
	} else if (file.endsWith('.png')) {
		return ` <link rel="preload" href="${file}" as="image" type="image/png">`
	} else {
		return ''
	}
}
