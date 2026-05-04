export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const query = getQuery(event)

  if (query.name) {
    return await $fetch(
      `${config.public.apiBase}/items/search/${query.name}`
    )
  }

  return await $fetch(`${config.public.apiBase}/items`)
})