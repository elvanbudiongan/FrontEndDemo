<template>
  <div>
    <h1>Staff - Create Inventory Item</h1>

    <NuxtLink to="/staff/items">
      <button>Go to Item List</button>
    </NuxtLink>

    <ItemForm @create="createItem" />

    <p v-if="successMessage">{{ successMessage }}</p>
  </div>
</template>

<script setup lang="ts">
import ItemForm from '~/components/ItemForm.vue'

const successMessage = ref<string>('')

const router = useRouter()

const createItem = async (payload: {
  name: string
  quantity: number
  price: number
}) => {
  try {
    await $fetch('/api/items', {
      method: 'POST',
      body: payload
    })

    successMessage.value = 'Item created successfully'
    await router.push('/admin/items')

  } catch (err) {
    console.error(err)
    successMessage.value = 'Failed to create item'
  }
}
</script>