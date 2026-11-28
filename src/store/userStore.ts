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
      async (data) => (await http.post('/api/auth/signin', data))
    ),

    logout() {
      this.token= null,
      localStorage.removeItem("access_token")
    },

    storeToken (token: string) {
      localStorage.setItem("access_token", token)
    }
  }
})