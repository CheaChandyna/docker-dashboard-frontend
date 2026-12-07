import { createRouter, createWebHistory } from "vue-router";
import MainLayout from "../layouts/MainLayout.vue";
import HomePage from "../pages/HomePage.vue";
import SimpleLayout from "../layouts/SimpleLayout.vue";
import LoginPage from "../pages/LoginPage.vue";
import { containerRouter } from "./containerRouter";
import { manageRouter } from "./manageRouter";
import { userRouter } from "./userRouter";
import { useUserStore } from "../store/userStore.ts";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'home',
          component: HomePage
        },
        ...userRouter,
        ...containerRouter,
        ...manageRouter,
      ]
    },
    {
      path: '/login',
      name: 'login-page',
      component: LoginPage,
      meta: { unAuth: true },
    },
  ],
})

router.beforeEach(async (to) => {
  const userStore = useUserStore()

  if(to.meta.requiresAuth && !userStore.isAuthenticated) {
    return '/login'
  } 

  if (to.meta.unAuth && userStore.isAuthenticated) {
    return '/'
  }
})

export default router;