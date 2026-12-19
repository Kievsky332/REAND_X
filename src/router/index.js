import { createWebHistory, createRouter } from 'vue-router'
import Base from "@/layouts/Base.vue";
import Home from '@/pages/Home.vue';
import Faq from '@/pages/Faq.vue';
import Generate from '@/pages/Generate.vue';


const routes = [
    {
        path: '/',
        component: Base, 
        children: [
            { path: '', name: 'home', component: Home },
            { path: 'faq', name: 'faq', component: Faq },
            { path: 'generate', name: 'generate', component: Generate },
        ]
    },
]


export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})
