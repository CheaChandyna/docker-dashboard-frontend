import UsersListingPage from '../pages/User/UsersListingPage.vue'
import UserCreatingPage from '../pages/User/UserCreatingPage.vue'

export const userRouter = [
  {
    path: '/users',
    name: 'users-page',
    component: UsersListingPage
  },
  {
    path: '/user/create',
    name: 'user-create-page',
    component: UserCreatingPage
  }
]