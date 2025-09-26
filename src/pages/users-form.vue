<template>
	<div>
		<h2>{{ isEdit ? '编辑用户' : '新建用户' }}</h2>
		<div style="display: flex; flex-direction: column; gap: 8px; max-width: 360px">
			<input v-model="form.name" placeholder="姓名" />
			<input v-model="form.email" placeholder="邮箱" />
			<input v-model="form.role" placeholder="角色" />
			<div style="display: flex; gap: 8px">
				<button :disabled="submitting" @click="submit">{{ submitting ? '提交中...' : '提交' }}</button>
				<button @click="$router.back()">返回</button>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getUser, createUser, updateUser, type UserItem } from '@/service/users'

const route = useRoute()
const router = useRouter()
const idParam = computed(() => Number(route.params.id))
const isEdit = computed(() => !!route.params.id)

const form = ref<Partial<UserItem>>({ name: '', email: '', role: '' })
const submitting = ref<boolean>(false)

async function loadDetail() {
	if (!isEdit.value) return
	const { data } = await getUser(idParam.value)
	form.value = { name: data.name, email: data.email, role: data.role }
}

async function submit() {
	if (!form.value.name) return alert('请输入姓名')
	submitting.value = true
	try {
		if (isEdit.value) {
			await updateUser(idParam.value, form.value)
		} else {
			await createUser(form.value)
		}
		router.push('/users')
	} finally {
		submitting.value = false
	}
}

onMounted(loadDetail)
</script>

<style scoped>
input {
	height: 32px;
	padding: 0 8px;
}
button {
	height: 32px;
	padding: 0 12px;
}
</style>
