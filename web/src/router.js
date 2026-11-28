import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      children: [
        {
          path: 'n/:ns/:file',
          name: 'native',
          component: () => import('./views/NativeView.vue'),
        },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    // The native view is a drawer over the list; never move the list behind it.
    if (to.name === 'native' || from.name === 'native') return false
    return { top: 0 }
  },
})
