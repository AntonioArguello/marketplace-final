import { api } from "@/lib/axios";
import { z } from "zod";

const ListAllCategoriesSchema = z.object({
    categories: z.array(z.object({
        id: z.string().uuid(),
        title: z.string(),
        slug: z.string()
    }))
})

type ListAllCategories = z.infer<typeof ListAllCategoriesSchema>

export async function getCategories() {
    const response = await api.get<ListAllCategories>("/categories")

    return response.data.categories
}