import { defineStore } from "pinia"
import http from "../utils/axiosHttps"
import { handleStoreHttpActions } from "../utils/storeHttpsActionHandler"

export const useUserStore = defineStore('user', {
  state: () => ({
    userData: null,
    token: localStorage.getItem("access_token") || null
  }),

  getters: {
    isAuthenticated: (state) => !!state.token
  },

  actions: {
    login: handleStoreHttpActions(
      async (data) => (await http.post('/auth/signin', data))
    ),

    createUser: handleStoreHttpActions(
      async (data) => (await http.post('/user/', data))
    ),

    getUser: handleStoreHttpActions(
      async (id) => (await http.get(`/user/${id}`))
    ),

    getUsers: handleStoreHttpActions(
      async () => (await http.get('/user/'))
    ),

    updateUser: handleStoreHttpActions(
      async (id, data) => (await http.patch(`/user/${id}`, data))
    ),

    resetPassword: handleStoreHttpActions(
      async (id, data) => (await http.patch(`/user/${id}/reset-password`, data))
    ),

    deleteUser: handleStoreHttpActions(
      async (id) => (await http.delete(`/user/${id}`))
    ),

    logout() {
      this.token= null,
      localStorage.removeItem("access_token")
    },

    storeToken (token: string) {
      this.token = token
      localStorage.setItem("access_token", token)
    }
  }
})