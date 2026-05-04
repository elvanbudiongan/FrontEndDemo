<template>
  <form @submit.prevent="submit">
    <div>
      <label for="name">Name:</label>
      <input 
        id="name" 
        v-model="name" 
        aria-label="Item Name"
        placeholder="Name" 
        required 
      />
    </div>

    <div>
      <label for="quantity">Quantity:</label>
      <input 
        id="quantity" 
        v-model.number="quantity" 
        aria-label="Item Quantity"
        type="number" 
        required 
      />
    </div>

    <div>
      <label for="price">Price:</label>
      <input 
        id="price" 
        v-model.number="price" 
        aria-label="Item Price"
        type="number" 
        step="0.01" 
        required 
      />
    </div>

    <button type="submit">Add Item</button>
  </form>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  (e: 'create', payload: {
    name: string
    quantity: number
    price: number
  }): void
}>()

const name = ref<string>('')
const quantity = ref<number>()
const price = ref<number>()

const submit = () => {
  emit('create', {
    name: name.value,
    quantity: quantity.value,
    price: price.value
  })

  name.value = ''
  quantity.value = ''
  price.value = ''
}
</script>