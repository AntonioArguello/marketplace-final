import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { ProductStatus } from "@/components/ui/product-status"
import { Textarea } from "@/components/ui/textarea"
import { CategorySelect } from "@/components/category-select"

import { z } from "zod"
import { useQuery } from "@tanstack/react-query"
import { useEffect, useState } from "react"

import type { productFormSchema } from "./schemas/product-form-schema"
import type { UseFormReturn } from "react-hook-form"
import type { GetProductByIdBody } from "@/api/products/get-product-by-id"
import { uploadAttachments } from "@/api/attachments/upload-attachments"
import { getCategories } from "@/api/products/get-categories-list"

interface ProductFormProps {
    form: UseFormReturn<z.infer<typeof productFormSchema>>
    data?: GetProductByIdBody
    status?: ProductStatus
    disabled?: boolean
    onCancel: () => void
    onSubmit: (values: z.infer<typeof productFormSchema>) => void
    mode?: "edit" | "create"
}

export function ProductForm({
    form,
    data,
    status,
    disabled,
    onCancel,
    onSubmit,
    mode = "edit"
}: ProductFormProps) {

    const { data: categories, isLoading: categoriesLoading } = useQuery({
        queryKey: ["categories"],
        queryFn: getCategories
    })

    useEffect(() => {
        if (
            data?.product
        ) {
            form.reset({
                title: data.product.title,
                categoryId: data.product.category.id,
                description: data.product.description,
                priceInCents: data.product.priceInCents,
                attachmentsIds: data.product.attachments.map(att => att.id),
            })
        }
    }, [data, form])

    const [selectedImages, setSelectedImages] = useState<File[]>([])

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setSelectedImages(Array.from(e.target.files))
        }
    }

    const handleFormSubmit = async (values: z.infer<typeof productFormSchema>) => {
        let attachmentsIds = data?.product.attachments.map(att => att.id) ?? []

        if (selectedImages.length > 0) {
            const uploaded = await uploadAttachments(selectedImages)
            const uploadedAttachmentsIds = uploaded.attachments.map(att => att.id)

            attachmentsIds = [...attachmentsIds, ...uploadedAttachmentsIds]
        }

        onSubmit({
            ...values,
            attachmentsIds
        })
    }

    return (
        <Form {...form}>
            <form
                className="flex w-[1030px] items-start gap-6 grow shrink-0 basis-0"
                onSubmit={form.handleSubmit(handleFormSubmit)}
            >

                <img src={data?.product.attachments[0].url} className="h-[340px] w-[415px] shrink-0" />
                <FormField
                    control={form.control}
                    name="attachmentsIds"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <Input
                                    id="fileUpload"
                                    type="file"
                                    onChange={handleFileChange}
                                    disabled={disabled}
                                />
                            </FormControl>

                            <div className="flex gap-2 mt-2">
                                {selectedImages.map((file, idx) => (
                                    <img
                                        key={idx}
                                        src={URL.createObjectURL(file)}
                                        alt="preview"
                                        className="h-16 w-16 object-cover rounded"
                                    />
                                ))}
                            </div>

                            <FormControl>
                                <Input type="hidden" {...field} />
                            </FormControl>
                        </FormItem>
                    )}
                />

                <div className="flex p-6 flex-col items-start grow shrink-0 basis-0 gap-6 bg-white rounded-[20px]">
                    <header className="flex justify-center items-center gap-2 self-stretch">
                        <h2 className="flex grow shrink-0 basis-0 title-sm text-gray-300">
                            {mode === "edit" ? "Dados do produto" : "Novo produto"}
                        </h2>

                        <ProductStatus status={status ?? data?.product.status} />
                    </header>

                    <div className="flex flex-col items-start gap-10 self-stretch">
                        <div className="flex flex-col gap-5">
                            <div className="flex gap-5">
                                <FormField
                                    control={form.control}
                                    name="title"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="label-md">Título</FormLabel>
                                            <FormControl>
                                                <Input type="text" {...field} disabled={disabled} />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="priceInCents"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="label-md">Valor</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    value={(field.value / 100)}
                                                    onChange={e => {
                                                        const value = e.target.value === "" ? 0 : Math.round(Number(e.target.value) * 100)
                                                        field.onChange(value)
                                                    }}
                                                    disabled={disabled}
                                                />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="label-md">Descrição</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Descrição do produto"
                                                {...field}
                                                disabled={disabled}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="categoryId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="label-md">Categoria</FormLabel>

                                        <CategorySelect
                                            value={field.value}
                                            onChange={field.onChange}
                                            categories={categories}
                                            isLoading={categoriesLoading}
                                            disabled={disabled}
                                        />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="flex items-center gap-3 self-stretch">
                            <Button onClick={onCancel} variant={"outline"} className="bg-white">Cancelar</Button>
                            <Button type="submit">
                                {mode === "edit" ? "Salvar alterações" : "Salvar e publicar"}
                            </Button>
                        </div>
                    </div>
                </div>

            </form>
        </Form>
    )
}

