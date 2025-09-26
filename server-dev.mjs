import fs from 'fs/promises'
import express from 'express'
import { createServer } from 'vite'

const port = process.env.PORT || 5173
const base = process.env.BASE || '/'

const app = express()

// 创建 Vite 开发服务器
let vite
try {
	vite = await createServer({
		server: {
			middlewareMode: true,
			host: '0.0.0.0',
			port: 3000,
		},
		appType: 'custom',
		configFile: 'vite.config.ssr.ts',
		base,
	})
	app.use(vite.middlewares)
	console.log('Vite dev server created successfully')
} catch (e) {
	console.error('Failed to create Vite dev server:', e.message)
	process.exit(1)
}

// Serve HTML
app.use('*', async (req, res) => {
	try {
		const url = req.originalUrl.replace(base, '')

		// 读取 HTML 模板
		let template = await fs.readFile('./index.html', 'utf-8')
		template = await vite.transformIndexHtml(url, template)

		// 加载服务端渲染函数
		const { render } = await vite.ssrLoadModule('/src/entry-server.ts')

		// 渲染应用
		const rendered = await render(url, {})

		// 替换模板中的占位符
		const html = template
			.replace(`<!--app-head-->`, rendered.head || '')
			.replace(`<!--app-html-->`, rendered.html || '')
			.replace(`<!--app-state-->`, `<script>window.__INITIAL_STATE__=${JSON.stringify(rendered.state)}</script>`)
			.replace(`<!--app-i18n-->`, `<script>window.__INITIAL_I18N__="${rendered.i18n}"</script>`)

		res.status(200).set({ 'Content-Type': 'text/html' }).send(html)
	} catch (e) {
		vite.ssrFixStacktrace(e)
		console.error('SSR Error:', e)
		res.status(500).end(e.stack)
	}
})

// 启动服务器
app.listen(port, '0.0.0.0', () => {
	console.log(`🚀 SSR Server started at http://localhost:${port}`)
	console.log(`📱 Open http://localhost:${port} in your browser`)
})
