<template>
  <div class="text-wrapper">
    <label class="input-label-style">{{ props.label }}</label>
    <select class="input-box-style" v-model="data">
      <option disabled :value="null">Please select</option>
      <option v-for="(option, index) in props.options" :key="index" :value="option.value">
        {{ option.text }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps({
  label: String,
  options: { 
    type: Array as () => Array<{ 
      value: number | string;
      text: string
    }>
  },
  modelValue: { 
    type: String, 
    default: null
  }
})

const emit = defineEmits(['update:modelValue'])
const data = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value)
})
</script>

<style scoped>
.text-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

select.input-box-style {
  appearance: none;
  -webkit-appearance: none;
  padding-right: 3rem;
  background-image: url("/icons/dropDownIcon.svg");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 15px 9px;
  cursor: pointer;
}
</style>
