import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import type { z } from "zod";
import type { ProductStatus } from "@/components/ui/product-status";
import type { productFormSchema } from "./schemas/product-form-schema";

import { ProductForm } from "./product-form";

import { getProductsById, type GetProductByIdBody } from "@/api/products/get-product-by-id";
import { changeProductStatus, type ChangeStatus } from "@/api/products/change-product-status";
import { editExistingProduct } from "@/api/products/edit-product";

export function EditProduct() {
    const { id } = useParams<{ id: string }>()

    const { data } = useQuery<GetProductByIdBody>({
        queryKey: ["get-product-by-id", id],
        queryFn: () => getProductsById(id!),
        enabled: !!id
    })

    const [status, setStatus] = useState<ProductStatus>()

    useEffect(() => {
        if (data?.product.status) {
            setStatus(data.product.status);
        }
    }, [data])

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
        mutationFn: ({ id, dataToSend }: { id: string; dataToSend: z.infer<typeof productFormSchema> }) => editExistingProduct(id, dataToSend),
        onSuccess: () => {
            navigate("/products")
        },
        onError: (error) => {
            console.error("Error handling form submission", error)
        }
    })

    const handleSubmit = async (formValues: z.infer<typeof productFormSchema>) => {
        mutation.mutate({ id: id!, dataToSend: formValues })
    }

    const handleStatus = async (statusToSet: ChangeStatus) => {
        if (!id) return;
        try {
            await changeProductStatus(id, statusToSet)
            setStatus(statusToSet)
        } catch (error) {
            console.error("Failed to change product status", error)
        }
    }

    return (
        <div className="flex flex-col items-center gap-20">

            <header className="flex w-[1030px] justify-center items-end gap-6">
                <div className="flex flex-col items-start gap-2 grow">
                    <a href="/products" className="action-sm text-primary hover:text-orange-dark">
                        Voltar
                    </a>
                    <h1 className="title-md text-gray-500">Editar produto</h1>
                    <p className="body-sm text-gray-300">Gerencie as informações do produto cadastrado</p>
                </div>

                <div className="flex pr-3 items-center gap-4">
                    {status === "available" && (
                        <>
                            <a
                                id="markAsSold"
                                href="#"
                                onClick={e => { e.preventDefault(); handleStatus("sold"); }}
                                className="action-sm text-primary hover:text-orange-dark"
                            >
                                Marcar como vendido
                            </a>
                            <a
                                id="markAsCancelled"
                                href="#"
                                onClick={e => { e.preventDefault(); handleStatus("cancelled"); }}
                                className="action-sm text-primary hover:text-orange-dark"
                            >
                                Desativar anúncio
                            </a>
                        </>
                    )}
                    {status === "sold" && (
                        <a
                            id="markAsAvailable"
                            href="#"
                            onClick={e => { e.preventDefault(); handleStatus("available"); }}
                            className="action-sm text-primary hover:text-orange-dark"
                        >
                            Marcar como disponível
                        </a>
                    )}
                    {status === "cancelled" && (
                        <a
                            id="markAsAvailable"
                            href="#"
                            onClick={e => { e.preventDefault(); handleStatus("available"); }}
                            className="action-sm text-primary hover:text-orange-dark"
                        >
                            Marcar como disponível
                        </a>
                    )}
                </div>
            </header>

            {data ? (
                <ProductForm
                    form={form}
                    data={data}
                    status={status}
                    disabled={status === "cancelled"}
                    onCancel={() => navigate('/products')}
                    onSubmit={handleSubmit}
                />
            ) : (
                <div>Carregando...</div>
            )}

        </div>
    )
}