export type ProductStatus =
    | "available"
    | "sold"
    | "cancelled"

interface ProductStatusProps {
    status?: ProductStatus
}

const productStatusMap: Record<ProductStatus, string> = {
    available: "ANUNCIADO",
    sold: "VENDIDO",
    cancelled: "DESATIVADO"
}

export function ProductStatus({ status }: ProductStatusProps) {
    if (!status) return null

    return (
        <p className={`text-white rounded-[9999px] label-sm px-2 py-1 ${status === 'available' ? 'bg-blue-dark' : status === 'sold' ? 'bg-success' : 'bg-gray-300'} flex content-center items-center`}>
            {productStatusMap[status]}
        </p>
    )
}