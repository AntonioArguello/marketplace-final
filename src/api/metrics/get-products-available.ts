import { api } from "@/lib/axios"

interface ProductsAvailableBody {
    amount: number
}

export async function ProductsAvailable() {
    const response = await api.get<ProductsAvailableBody>("/sellers/metrics/products/available")

    return response.data
}