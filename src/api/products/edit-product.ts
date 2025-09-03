import { api } from "@/lib/axios";

interface EditProduct {
    title: string,
    categoryId: string,
    description: string,
    priceInCents: number,
    attachmentsIds: string[]
}

export async function editExistingProduct(id: string, data: EditProduct) {
    await api.put(`/products/${id}`, data)
}