import { ProductsFilter } from "./products-filter";
import { ProductCardButton } from "./product-card-button";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";

import { getProducts } from "@/api/products/get-products-from-seller";

export function Products() {
    const [searchParams] = useSearchParams()

    const search = searchParams.get("search") || ""
    const status = searchParams.get("status") || ""

    const { data } = useQuery({
        queryKey: ["get-products", { search, status }],
        queryFn: () => getProducts({ search, status })
    })

    return (
        <div className="flex flex-col items-center gap-20">
            <header className="flex flex-col w-[1030px] items-start gap-2">
                <h1 className="title-md text-gray-500">Seus produtos</h1>
                <p className="body-sm text-gray-300">Acesse e gerencie a sua lista de produtos à venda</p>
            </header>

            <div className="flex w-[1030px] items-start gap-6">
                <ProductsFilter />

                <div className="flex w-[679px] items-start content-start gap-4 flex-wrap">
                    {data && data.products.slice().reverse().map(product => (
                        <ProductCardButton key={product.id} product={product} />
                    ))}
                </div>
            </div>

        </div>
    )
}