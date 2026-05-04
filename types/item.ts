export interface Item {
  id: string
  name: string
  quantity: number
  price: number
  createdBy?: string | null
  createdAt: string
  updatedAt: string
}