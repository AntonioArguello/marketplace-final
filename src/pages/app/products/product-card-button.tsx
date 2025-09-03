import { ProductStatus } from "@/components/ui/product-status";
import { useNavigate } from "react-router";

interface ProductCardButtonProps {
    product: {
        id: string
        title: string
        description: string
        priceInCents: number
        status: "available" | "sold" | "cancelled"
        category: { title: string }
        attachments: { url: string }[]
    }
}

export function ProductCardButton({ product }: ProductCardButtonProps) {
    const navigate = useNavigate()

    return (
        <button
            type="button"
            className="flex flex-col w-[331px] p-1 items-start shrink-0 bg-white rounded-2xl hover:outline-1"
            onClick={() => navigate(`/edit-product/${product.id}`)}
        >
            <div className="h-[144px] rounded-2xl overflow-hidden relative">
                <div className="flex gap-1 bg-transparent absolute top-3 right-2">
                    <ProductStatus status={product.status} />
                    <p className="bg-gray-400 text-white rounded-4xl label-sm px-2 py-1 flex content-center items-center">{product.category.title}</p>
                </div>
                <img src={product.attachments[0].url} alt="" />
            </div>

            <div className="flex flex-col gap-2 p-3 pb-4 w-full">
                <div className="flex gap-4 items-center">
                    <p className="flex grow subtitle text-gray-400">{product.title}</p>
                    <p className="flex gap-1 items-baseline">
                        <span className="label-md text-gray-500">R$</span>
                        <span className="text-lg font-bold text-gray-500">
                            {(product.priceInCents / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                    </p>
                </div>
                <p className="line-clamp-2 overflow-hidden text-ellipsis text-left body-sm text-gray-300">
                    {product.description}
                </p>
            </div>
        </button>
    );
}