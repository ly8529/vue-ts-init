import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router'

const routes = [
	{ path: '/', component: () => import('@/components/HelloWorld.vue') },
	{ path: '/login', component: () => import('@/pages/login.vue') },
	{ path: '/account', component: () => import('@/pages/account.vue') },
	{ path: '/bfc', component: () => import('@/pages/bfc.vue') },
	{ path: '/doublylinked', component: () => import('@/pages/doublylinked.vue') },
	{ path: '/mergeLinkedLists', component: () => import('@/pages/mergeLinkedLists.vue') },
	{ path: '/users', component: () => import('@/pages/users-list.vue') },
	{ path: '/users/new', component: () => import('@/pages/users-form.vue') },
	{ path: '/users/:id', component: () => import('@/pages/users-detail.vue') },
	{ path: '/users/:id/edit', component: () => import('@/pages/users-form.vue') },
	{ path: '/:pathMatch(.*)*', redirect: '/' },
]

export function createSSRRouter() {
	return createRouter({
		history: typeof window !== 'undefined' ? createWebHistory() : createMemoryHistory(),
		routes,
	})
}

const router = createSSRRouter()

router.beforeEach((_to, _from, next) => {
	next()
})

export default router
