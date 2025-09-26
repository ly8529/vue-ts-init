<template>
	<h1>account 页面</h1>
	<button @click="toLogin">toLogin</button>
	<button @click="testReq">test request</button>
	<div v-if="result">{{ result }}</div>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import $api from '@/service/request'

const router = useRouter()
function toLogin() {
	router.push({
		path: '/login',
	})
}

const result = ref<string>('')
async function testReq() {
	try {
		const res = await $api.test()
		result.value = JSON.stringify(res.data)
	} catch (e: any) {
		result.value = e?.message || 'error'
	}
}
</script>
