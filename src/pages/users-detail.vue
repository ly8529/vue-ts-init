<template>
	<div>
		<h2>用户详情</h2>
		<div v-if="loading">Loading...</div>
		<div v-else-if="!user">未找到</div>
		<div v-else>
			<p>
				<b>ID:</b>
				{{ user.id }}
			</p>
			<p>
				<b>姓名:</b>
				{{ user.name }}
			</p>
			<p>
				<b>邮箱:</b>
				{{ user.email || '-' }}
			</p>
			<p>
				<b>角色:</b>
				{{ user.role || '-' }}
			</p>
			<div style="display: flex; gap: 8px; margin-top: 12px">
				<button @click="$router.push(`/users/${user.id}/edit`)">编辑</button>
				<button @click="$router.push('/users')">返回</button>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getUser, type UserItem } from '@/service/users'

const route = useRoute()
const user = ref<UserItem | null>(null)
const loading = ref<boolean>(false)

async function loadDetail() {
	loading.value = true
	try {
		const id = Number(route.params.id)
		const { data } = await getUser(id)
		user.value = data
	} finally {
		loading.value = false
	}
}

onMounted(loadDetail)
</script>

<style scoped>
p {
	line-height: 28px;
}
</style>
