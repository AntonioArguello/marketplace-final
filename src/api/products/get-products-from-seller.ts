import { api } from "@/lib/axios"

interface GetProductsBody {
    products: [
        {
            id: string,
            title: string,
            description: string,
            priceInCents: number,
            status: "available" | "sold" | "cancelled",
            owner: {
                id: string,
                name: string,
                phone: string,
                email: string,
                avatar: {
                    id: string,
                    url: string
                }
            },
            category: {
                id: string,
                title: string,
                slug: string
            },
            attachments: [
                {
                    id: string,
                    url: string
                }
            ]
        }
    ]
}

export async function getProducts(params: { search?: string; status?: string }) {
    const filteredParams = Object.fromEntries(
        Object.entries(params).filter(([, value]) => value)
    )

    const response = await api.get<GetProductsBody>("/products/me", { params: filteredParams })

    return response.data
}