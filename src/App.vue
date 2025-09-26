<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useStore } from '@/stores'
import { useI18n } from 'vue-i18n'

const store = useStore()
const { t } = useI18n()
const isClient = ref(false)

onMounted(() => {
	isClient.value = true
})
</script>

<template>
	<div class="app">
		<header class="app-header">
			<h1>{{ t('app.title') }}</h1>
			<p>{{ t('app.description') }}</p>
		</header>

		<nav class="app-nav">
			<router-link to="/" class="nav-link">首页</router-link>
			<router-link to="/login" class="nav-link">登录</router-link>
			<router-link to="/account" class="nav-link">账户</router-link>
			<router-link to="/bfc" class="nav-link">BFC</router-link>
		</nav>

		<main class="app-main">
			<div class="ssr-info">
				<h2>SSR 状态信息</h2>
				<p>
					<strong>渲染环境:</strong>
					{{ isClient ? '客户端' : '服务端' }}
				</p>
				<p>
					<strong>当前计数:</strong>
					{{ store.count }}
				</p>
				<p>
					<strong>当前语言:</strong>
					{{ $i18n.locale }}
				</p>
				<p>
					<strong>用户状态:</strong>
					{{ store.isLoggedIn ? '已登录' : '未登录' }}
				</p>
			</div>

			<router-view></router-view>
		</main>
	</div>
</template>

<style scoped>
.app {
	min-height: 100vh;
	background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	color: white;
}

.app-header {
	text-align: center;
	padding: 2rem;
	background: rgba(255, 255, 255, 0.1);
	backdrop-filter: blur(10px);
}

.app-header h1 {
	margin: 0 0 1rem 0;
	font-size: 2.5rem;
	font-weight: bold;
}

.app-header p {
	margin: 0;
	font-size: 1.2rem;
	opacity: 0.9;
}

.app-nav {
	display: flex;
	justify-content: center;
	gap: 2rem;
	padding: 1rem;
	background: rgba(255, 255, 255, 0.05);
}

.nav-link {
	color: white;
	text-decoration: none;
	padding: 0.5rem 1rem;
	border-radius: 0.5rem;
	transition: all 0.3s ease;
}

.nav-link:hover,
.nav-link.router-link-active {
	background: rgba(255, 255, 255, 0.2);
	transform: translateY(-2px);
}

.app-main {
	padding: 2rem;
	max-width: 1200px;
	margin: 0 auto;
}

.ssr-info {
	background: rgba(255, 255, 255, 0.1);
	padding: 1.5rem;
	border-radius: 1rem;
	margin-bottom: 2rem;
	backdrop-filter: blur(10px);
}

.ssr-info h2 {
	margin: 0 0 1rem 0;
	color: #ffd700;
}

.ssr-info p {
	margin: 0.5rem 0;
	font-size: 1.1rem;
}

.logo {
	height: 6em;
	padding: 1.5em;
	will-change: filter;
	transition: filter 300ms;
}
.logo:hover {
	filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
	filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
