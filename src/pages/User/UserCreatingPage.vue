<template>
  <div class="page">
    <div class="section-container">
      <div class="header">
        <img src="/icons/settings.svg" alt="settings">
        <p class="title">Create User</p>
      </div>
    </div>

    <div class="section-container">
      <form @submit.prevent="createUser">
        <div class="input-wrapper">
          <InputText 
            label="First Name"
            id="first-name"
            type="text"
            autocomplete="given-name"
            placeholder="First Name"
            v-model="data.firstName"
          />

          <InputText 
            label="Last Name"
            id="last-name"
            type="text"
            autocomplete="family-name"
            placeholder="Last Name"
            v-model="data.lastName"
          />

          <InputText 
            label="Email"
            id="email"
            type="email"
            autocomplete="email"
            placeholder="example@gmail.com"
            v-model="data.email"
          />
          
          <InputSelect 
            label="Role"
            :options="role"
            v-model="data.role"
          />
        </div>

        <CustomButton 
          icon="add"
          label="Add User"
          @click="createUser()"
        />
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import InputText from '../../components/common/InputText.vue';
import InputSelect from '../../components/common/InputSelect.vue';
import CustomButton from '../../components/button/CustomButtonStroke.vue';
import { ref } from 'vue';
import responseHandler from '../../utils/responseHandler.ts';
import { useUserStore } from '../../store/userStore.ts';

const role = [
  { value: 'admin', text: 'Admin' },
  { value: 'user', text: 'User' },
]

const router = useRouter()
const isLoading = ref(false)

const userStore = useUserStore()
const handleResponse = responseHandler()

const data = ref({
  firstName: '',
  lastName: '',
  email: '',
  role: ''
})

const createUser = async () => {
  const response = await userStore.createUser(data.value)
  if(response.success) {
    handleResponse(response)
    router.push('')
  } else {
    handleResponse(response)
  }
}

</script>

<style scoped lang="scss">
.page {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;

  .section-container {
    
    .input-wrapper {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      padding: 1rem 0;
    }
  }
  
  .action-container {
    background-color: var(--white);
    padding: 1rem;
    border-radius: 0.75rem;
  }

}
</style>