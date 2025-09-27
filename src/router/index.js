import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import TodoDetail from '../pages/TodoDetail.vue'
import NotFound from '../pages/NotFound.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/todos/:id', component: TodoDetail, props: true },
  { path: '/:pathMatch(.*)*', component: NotFound },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
