import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/Home.vue';
import ChatAssistant from '../components/ChatAssistant.vue'; // import the chat component

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/chat', name: 'Chat', component: ChatAssistant }, // this matches the navbar link
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
