<template>
  <div>
    <h1>Staff - Inventory List</h1>

    <NuxtLink to="/staff">
      <button>Back to Create Item</button>
    </NuxtLink>

    <SearchBar @search="onSearch" />

    <div v-if="pending">Loading...</div>
    <div v-if="error">Error loading items</div>

    <ItemTable
      :items="items || []"
      :isAdmin="false"
    />
  </div>
</template>

<script setup lang="ts">
import type { Item } from '~/types/item'
import ItemTable from '~/components/ItemTable.vue'
import SearchBar from '~/components/SearchBar.vue'

const searchKeyword = ref<string>('')

const { data: items, pending, error } = await useFetch<Item[]>('/api/items', {
  watch: [searchKeyword],
  query: computed(() => {
    if (!searchKeyword.value) return {}
    return { name: searchKeyword.value }
  }),
  default: () => []
})

const onSearch = (keyword: string) => {
  searchKeyword.value = keyword
}
</script>