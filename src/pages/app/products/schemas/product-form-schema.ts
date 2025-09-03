import { z } from "zod";

export const productFormSchema = z.object({
    title: z.string(),
    categoryId: z.string(),
    description: z.string(),
    priceInCents: z.number(),
    attachmentsIds: z.array(z.string())
})