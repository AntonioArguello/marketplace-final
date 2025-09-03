import { api } from "@/lib/axios"

interface CreateNewProduct {
    title: string,
    categoryId: string,
    description: string,
    priceInCents: number,
    attachmentsIds: string[]
}

export async function createNewProduct(data: CreateNewProduct) {
    const response = await api.post("/products", data)
    return response
}