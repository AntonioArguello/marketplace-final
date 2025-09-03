import { api } from "@/lib/axios"

interface MonthlyViewedProductsBody {
    amount: number
}

export async function MonthlyViewedProducts() {
    const response = await api.get<MonthlyViewedProductsBody>("/sellers/metrics/views")

    return response.data
}