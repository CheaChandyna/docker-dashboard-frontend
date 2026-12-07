<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      @close="isOpen = false"
      @click.self="dialog?.close()"
    >
      <div class="title">
        <h2>Update Details</h2>
        <hr>
      </div>

      <div class="input-container container">
        <div class="input-gap">
          <InputText
            label="First Name"
            id="firstName"
            type="text"
            autocomplete="given-name"
            v-model="newData.firstName"
            />
            
          <InputText
          label="Last Name"
          id="lastName"
            type="text"
            autocomplete="family-name"
            v-model="newData.lastName"
            />
          </div>
          
          <div class="input-gap">
            <InputText
            label="Email"
            id="email"
            type="email"
            autocomplete="email"
            v-model="newData.email"
            />
            
          <InputText
          label="Role"
          id="role"
          type="text"
          v-model="newData.role"
          />
        </div>
      </div>

      <div class="actions">
        <CustomButtonStroke
          icon="up"
          label="Update"
          hexColor="var(--primary-600)"
          @click="submit"
        />
        <CustomButtonStroke
          icon="down"
          label="Cancel"
          hexColor="var(--red)"
          @click="dialog?.close()"
        />
      </div>
  </dialog>
  </Teleport>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import { UserRole, type User } from '../../types/user.ts';
import InputText from '../../components/common/InputText.vue';
import CustomButtonStroke from '../../components/button/CustomButtonStroke.vue';

const newData = reactive<User>({
  id: 0,
  firstName: '',
  lastName: '',
  username: '',
  email: '',
  role: UserRole.USER,
})

const isOpen = defineModel<boolean>('isOpen', { required: true })
const props = defineProps<{user: User | null}>()
const emit = defineEmits(['update:user'])

const dialog = ref<HTMLDialogElement>();


watch(() => props.user, (user) => {
  if (user) Object.assign(newData, user)
})

watch(isOpen, (opened) => {
  if (opened) dialog.value?.showModal()
  else dialog.value?.close()
})

const submit = () => { 
  emit('update:user', { ...newData })
  isOpen.value = false
}
</script>

<style scoped lang="scss">
dialog {
  position: fixed;
  top: 40%;
  left: 50%;
  transform: translate(-50%, -50%);
  border: none;
  border-radius: 1.25rem;
  padding: 2rem;

  .title {
    font-size: 1.5rem;
    font-weight: bold;
    margin-bottom: 1rem;

    hr {
      margin:1rem 0;
    }
  }

  .container {
    display: flex;
    gap: 2rem;
    
    .input-gap {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 1.5rem;
    margin-top: 1rem;
  }
}

dialog::backdrop {
  background: rgba(0, 0, 0, 0.5);
}
</style>