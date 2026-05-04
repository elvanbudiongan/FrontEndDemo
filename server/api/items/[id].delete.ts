export default defineEventHandler(async (event) => {
  const id = event.context.params?.id
  const config = useRuntimeConfig()

  return await $fetch(`${config.public.apiBase}/items/${id}`, {
    method: 'DELETE'
  })
})