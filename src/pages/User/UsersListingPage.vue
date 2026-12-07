<template>
  <div v-if="isLoading" class="loading-component">
    <LoadingComponent />
  </div>

  <div v-else class="page">
    <div class="section-container">
      <div class="header">
        <img src="/icons/settings.svg" alt="settings">
        <p class="title">Actions</p>
      </div>
      <div class="action-buttons">
        <CustomButton 
          icon="add"
          label="Add User"
          @click="router.push('/user/create')"
        />
      </div>
    </div>

    <div class="table-container">
      <TableComponent>
        <colgroup>
          <col style="width:20%">
          <col style="width:25%">
          <col style="width:20%">
          <col style="width:15%">
          <col style="width:20%">
        </colgroup>

        <thead>
          <tr>
            <th>Full Name</th>
            <th>Email</th>
            <th>Username</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(user, index) in usersData"
            :key="index"
          >
            <td style="text-transform: capitalize;">{{ user.firstName }} {{ user.lastName }}</td>
            <td>{{ user.email }}</td>
            <td>{{ user.username }}</td>
            <td style="text-transform: capitalize;">{{ user.role }}</td>
            <td style="display: flex; gap: 0.75rem;">
              <CustomButtonIcon icon="edit" @click="openEditDialog(user)"/>
              <CustomButtonIcon icon="delete" @click="openDeleteDialog(user.id)"/>
            </td>
          </tr>
        </tbody>
      </TableComponent>

      <UserEditingDialog
        :user="selectedUser"
        v-model:is-open="EditOpen"
        @update:user="handleUserUpdate"
      />

      <UserDeletingDialog
        v-model:is-open="DeleteOpen"
        @deleteUser="handleUserDelete"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import CustomButton from '../../components/button/CustomButtonStroke.vue';
import CustomButtonIcon from '../../components/button/CustomButtonIcon.vue';
import TableComponent from '../../components/TableComponent.vue';
import { useUserStore } from '../../store/userStore.ts';
import { onMounted, ref, watch } from 'vue';
import type { User } from '../../types/user.ts';
import UserEditingDialog from './UserEditingDialog.vue';
import LoadingComponent from '../../components/common/LoadingComponent.vue';
import responseHandler from '../../utils/responseHandler.ts';
import UserDeletingDialog from './UserDeletingDialog.vue';

const router = useRouter()
const isLoading = ref(false)

const EditOpen = ref(false);
const DeleteOpen = ref(false);
const selectedUser = ref<User | null>(null)
const deleteUserId = ref<number | null>(null)

const openEditDialog = (user: User) => {
  selectedUser.value = user
  EditOpen.value = true
}

const openDeleteDialog = (userId: number) => {
  deleteUserId.value = userId
  DeleteOpen.value = true
}

const userStore = useUserStore()
const usersData = ref<User[]>([])
const handleResponse = responseHandler()

onMounted(async() => {
  const response = await userStore.getUsers()

  if(response.success) {
    usersData.value = response.data.data
  } else {
    console.log(response.error)
  }
})

const handleUserUpdate = async (emittedUser: User) => {
  const { id, username, ...userData } = emittedUser
  
  const response = await userStore.updateUser(id, userData)
  if(response.success) {
    const index = usersData.value.findIndex(user => user.id === emittedUser.id)
    if(index !== -1) {
      usersData.value[index] = emittedUser
      EditOpen.value = false
    }
  }
  handleResponse(response)
}

const handleUserDelete = async () => {
  const userId = deleteUserId.value

  const response = await userStore.deleteUser(userId)
  if(response.success) {
    usersData.value = usersData.value.filter(user => user.id !== userId)
    DeleteOpen.value = false
  }
  handleResponse(response)
}

watch([EditOpen], (newValue) => {
  if(!newValue) {
    selectedUser.value = null
  }
})

watch([DeleteOpen], (newValue) => {
  if(!newValue) {
    deleteUserId.value = null
  }
})
</script>

<style scoped lang="scss">
.page {
  padding: 1rem;
  
  .action-container {
    background-color: var(--white);
    padding: 1rem;
    border-radius: 0.75rem;

    .action-buttons {
      padding-top: 1rem;
      display: flex;
      gap: 0.75rem
    }
  }

  .table-container {
    background-color: var(--white);
    padding: 1rem;
    margin-top: 1rem;
    border-radius: 0.75rem;      
  }
}
</style>