<template>
  <div class="relative h-10 flex items-center gap-2 px2 py1 border-box bg-secondary">
    <div class="h-6 w-6 border rounded-full border-base" :style="{ background: value }" />
    <div v-if="showValue" class="text-sm font-mono">
      {{ value }}
    </div>
    <input v-model="value" type="color" class="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0">
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  showValue?: boolean
}>(), {
  showValue: true,
})
const value = defineModel<string>('modelValue')
</script>
