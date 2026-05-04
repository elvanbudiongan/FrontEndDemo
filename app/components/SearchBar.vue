<template>
  <input
    v-model="keyword"
    @input="onSearch"
    placeholder="Search item..."
  />
</template>

<script setup lang="ts">
const emit = defineEmits<{
  (e: 'search', keyword: string): void
}>()

const keyword = ref<string>('')

const onSearch = () => {
  emit('search', keyword.value)
}
</script>