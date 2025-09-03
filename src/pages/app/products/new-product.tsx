import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

import { ProductForm } from "./product-form";
import type { z } from "zod";
import type { productFormSchema } from "./schemas/product-form-schema";
import { useMutation } from "@tanstack/react-query";
import { createNewProduct } from "@/api/products/create-new-product";

export function NewProduct() {
    const form = useForm<z.infer<typeof productFormSchema>>({
        defaultValues: {
            title: "",
            attachmentsIds: [],
            categoryId: "",
            description: "",
            priceInCents: 0,
        }
    })

    const navigate = useNavigate()

    const mutation = useMutation({
        mutationFn: ({ dataToSend }: { dataToSend: z.infer<typeof productFormSchema> }) => createNewProduct(dataToSend),
        onSuccess: () => {
            navigate("/products")
        },
        onError: (error) => {
            console.error("Error handling form submission", error)
        }
    })

    const handleSubmit = async (formValues: z.infer<typeof productFormSchema>) => {
        mutation.mutate({ dataToSend: formValues })
    }
    return (
        <div className="flex flex-col items-center gap-20">

            <header className="flex w-[1030px] justify-center items-end gap-6">
                <div className="flex flex-col items-start gap-2 grow">
                    <h1 className="title-md text-gray-500">Novo produto</h1>
                    <p className="body-sm text-gray-300">Cadastre um produto para venda no marketplace</p>
                </div>
            </header>

            <ProductForm form={form} mode="create" onCancel={() => navigate('/products')} onSubmit={handleSubmit} />
        </div>
    )
}