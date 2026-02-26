import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { useTaskStore } from '../stores/taskStore'

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/login',
        name: 'login',
        component: () => import('../views/LoginView.vue')
    },
    {
        path: '/register',
        name: 'register',
        component: () => import('../views/RegisterView.vue')
    },
    {
        path: '/todo',
        name: 'todo',
        component: () => import('../views/TodoView.vue'),
        meta: { requiresAuth: true, layout: 'dashboard' }
    },
    {
        path: '/progress',
        name: 'progress',
        component: () => import('../views/InProgressView.vue'),
        meta: { requiresAuth: true, layout: 'dashboard' }
    },
    {
        path: '/completed',
        name: 'completed',
        component: () => import('../views/CompletedView.vue'),
        meta: { requiresAuth: true, layout: 'dashboard' }
    },
    {
        path: '/profile',
        name: 'profile',
        component: () => import('../views/ProfileView.vue'),
        meta: { requiresAuth: true, layout: 'dashboard' }
    },
    {
        path: '/dashboard',
        name: 'dashboard',
        component: () => import('../views/DashboardView.vue'),
        meta: { requiresAuth: true, layout: 'dashboard' }
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: () => import('../views/NotFound.vue')
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    const store = useTaskStore()
    if (to.meta.requiresAuth && !store.user) {
        next('/login')
    } else {
        next()
    }
})

export default router
