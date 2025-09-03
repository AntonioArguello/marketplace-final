import { api } from "@/lib/axios"

interface ProductsSoldBody {
    amount: number
}

export async function ProductsSold() {
    const response = await api.get<ProductsSoldBody>("/sellers/metrics/products/sold")

    return response.data
}