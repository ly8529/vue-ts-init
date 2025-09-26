<template>
	<div>
		<h2>Users 列表</h2>
		<div style="margin: 12px 0; display: flex; gap: 8px; align-items: center">
			<input v-model="keyword" placeholder="搜索关键字" />
			<button @click="fetchData">搜索</button>
			<button @click="$router.push('/users/new')">新建</button>
		</div>
		<ul>
			<li v-for="u in users" :key="u.id">
				<router-link :to="`/users/${u.id}`">{{ u.name }} ({{ u.email || '-' }})</router-link>
			</li>
		</ul>
		<div v-if="loading">Loading...</div>
		<div v-else-if="!users.length">暂无数据</div>
	</div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { listUsers, type UserItem } from '@/service/users'

const users = ref<UserItem[]>([])
const loading = ref<boolean>(false)
const keyword = ref<string>('')

async function fetchData() {
	loading.value = true
	try {
		const { data } = await listUsers({ keyword: keyword.value })
		users.value = data.items
	} finally {
		loading.value = false
	}
}

onMounted(fetchData)
</script>

<style scoped>
ul {
	padding-left: 16px;
}
li {
	line-height: 28px;
}
</style>
