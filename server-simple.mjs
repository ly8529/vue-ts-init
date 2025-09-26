import fs from 'fs/promises'
import express from 'express'

const isProduction = process.env.NODE_ENV === 'production'
const port = process.env.PORT || 5173
const base = process.env.BASE || '/'

// Cached production assets
let templateHtml = ''
let ssrManifest = undefined

if (isProduction) {
	try {
		templateHtml = await fs.readFile('./dist/client/index.html', 'utf-8')
		ssrManifest = await fs.readFile('./dist/client/.vite/ssr-manifest.json', 'utf-8')
	} catch (e) {
		console.log('Production assets not found, running in development mode')
	}
}

const app = express()

// Add Vite or respective production middlewares
let vite
if (!isProduction) {
	try {
		const { createServer } = await import('vite')
		vite = await createServer({
			server: { middlewareMode: true },
			appType: 'custom',
			base,
		})
		app.use(vite.middlewares)
	} catch (e) {
		console.error('Failed to start Vite dev server:', e.message)
		process.exit(1)
	}
} else {
	try {
		const compression = (await import('compression')).default
		const sirv = (await import('sirv')).default
		app.use(compression())
		app.use(base, sirv('./dist/client', { extensions: [] }))
	} catch (e) {
		console.error('Failed to load production middlewares:', e.message)
	}
}

// Serve HTML
app.use('*', async (req, res) => {
	try {
		const url = req.originalUrl.replace(base, '')

		let template
		let render
		if (!isProduction) {
			// Always read fresh template in development
			template = await fs.readFile('./index.html', 'utf-8')
			template = await vite.transformIndexHtml(url, template)
			render = (await vite.ssrLoadModule('/src/entry-server.ts')).render
		} else {
			template = templateHtml
			render = (await import('./dist/server/entry-server.js')).render
		}

		const rendered = await render(url, ssrManifest ? JSON.parse(ssrManifest) : {})

		const html = template
			.replace(`<!--app-head-->`, rendered.head || '')
			.replace(`<!--app-html-->`, rendered.html || '')
			.replace(`<!--app-state-->`, `<script>window.__INITIAL_STATE__=${JSON.stringify(rendered.state)}</script>`)
			.replace(`<!--app-i18n-->`, `<script>window.__INITIAL_I18N__="${rendered.i18n}"</script>`)

		res.status(200).set({ 'Content-Type': 'text/html' }).send(html)
	} catch (e) {
		if (!isProduction && vite) {
			vite.ssrFixStacktrace(e)
		}
		console.log(e.stack)
		res.status(500).end(e.stack)
	}
})

// Start http server
app.listen(port, () => {
	console.log(`Server started at http://localhost:${port}`)
})
