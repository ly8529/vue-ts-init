import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'

// SSR 专用配置
export default defineConfig({
	resolve: {
		alias: [
			{
				find: '@',
				replacement: resolve(__dirname, 'src'),
			},
			{
				find: /^vue$/,
				replacement: 'vue/dist/vue.runtime.esm-bundler.js',
			},
		],
	},
	build: {
		ssr: true,
		rollupOptions: {
			input: {
				server: resolve(__dirname, 'src/entry-server.ts'),
			},
		},
		outDir: 'dist/server',
	},
	ssr: {
		noExternal: ['vue', 'vue-router', 'pinia', 'vue-i18n', 'ant-design-vue', '@ant-design/icons-vue', '@ant-design/icons-svg', 'scroll-into-view-if-needed', 'compute-scroll-into-view'],
		target: 'node',
	},
	plugins: [
		vue(),
		createSvgIconsPlugin({
			iconDirs: [resolve(__dirname, 'src/assets/icons')],
		}),
	],
})
