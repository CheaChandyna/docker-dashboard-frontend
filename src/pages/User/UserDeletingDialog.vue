<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      @close="isOpen = false"
      @click.self="dialog?.close()"
    >
      <div class="title">
        <h2>Delete User?</h2>
        <hr>
        <p style="color: var(--red); font-size: 1.25rem;">Are you sure you want to delete this user? This action cannot be undone.</p>
      </div>

      <div class="input-container container">
      </div>

      <div class="actions">
        <CustomButtonStroke
          icon="up"
          label="Delete"
          hexColor="var(--red)"
          @click="submit"
        />
        <CustomButtonStroke
          icon="down"
          label="Cancel"
          hexColor="var(--primary-600)"
          @click="dialog?.close()"
        />
      </div>
  </dialog>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import CustomButtonStroke from '../../components/button/CustomButtonStroke.vue';

const isOpen = defineModel<boolean>('isOpen', { required: true })
const emit = defineEmits(['deleteUser'])
const dialog = ref<HTMLDialogElement>();

watch(isOpen, (opened) => {
  if (opened) dialog.value?.showModal()
  else dialog.value?.close()
})

const submit = () => { 
  emit('deleteUser')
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