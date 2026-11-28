import { createRouter, createWebHistory } from "vue-router";
import MainLayout from "../layouts/MainLayout.vue";
import HomePage from "../pages/HomePage.vue";
import UsersListingPage from "../pages/UsersListingPage.vue";
import SimpleLayout from "../layouts/SimpleLayout.vue";
import LoginPage from "../pages/LoginPage.vue";
import { containerRouter } from "./containerRouter";
import { manageRouter } from "./manageRouter";
import { useUserStore } from "../store/userStore.ts";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: HomePage
        },
        {
          path: '/users',
          name: 'users-page',
          component: UsersListingPage
        },
        ...containerRouter,
        ...manageRouter,
      ]
    },
    {
      path: '/login',
      component: SimpleLayout,
      children: [
        {
          path: '',
          name: 'login-page',
          component: LoginPage
        }
      ]
    }
  ],
})

router.beforeEach(async (to, form, next) => {
  const userStore = useUserStore()

  if(to.meta.requiresAuth && !userStore.isAuthenticated) {
    next('home')
  } else if (to.path === '/login' && userStore.isAuthenticated) {
    next('/')
  } else {
    next()
  }
})

export default router;