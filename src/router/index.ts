import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory('/'),
  routes: [
    {
      path: '/',
      name: 'editor',
      component: () => import('../views/Editor.vue')
    },
    {
      path: '/player',
      name: 'player',
      component: () => import('../views/Player.vue')
    }
  ]
});

export default router;
