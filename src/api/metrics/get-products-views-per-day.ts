import { api } from "@/lib/axios"

interface ProductsViewBody {
    viewsPerDay: [
        {
            "date": string,
            "amount": number
        }
    ]
}

export async function ProductsViewPerDay() {
    const response = await api.get<ProductsViewBody>("/sellers/metrics/views/days")

    return response.data
}