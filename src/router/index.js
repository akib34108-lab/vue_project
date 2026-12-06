import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: "/department",
        name: "department",
        component: () => import('../views/Department.vue')
    },
    {
        path: '/',
        name: 'home',
        component: () => import('../views/Home.vue')
    },
    {
        path: '/designation',
        name: 'designation',
        component: () => import('../views/Designation.vue')
    }
]

const router = createRouter({ history: createWebHistory(), routes })

export default router