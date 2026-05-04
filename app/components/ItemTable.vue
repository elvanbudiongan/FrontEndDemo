<template>
  <table border="1" width="100%">
    <thead>
      <tr>
        <th>Name</th>
        <th>Quantity</th>
        <th>Price</th>
        <th v-if="isAdmin">Actions</th>
      </tr>
    </thead>

    <tbody>
      <tr v-for="item in items" :key="item.id">
        <td>{{ item.name }}</td>
        <td>{{ item.quantity }}</td>
        <td>P {{ item.price }}</td>

        <td v-if="isAdmin">
          <button @click="emit('delete', item.id)">Delete</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup lang="ts">
import type { Item } from '~/types/item'

defineProps<{
  items: Item[]
  isAdmin: boolean
}>()

const emit = defineEmits<{
  (e: 'delete', id: string): void
}>()
</script>