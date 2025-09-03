import { ProductsAvailable } from "@/api/metrics/get-products-available"
import { useQuery } from "@tanstack/react-query"

export function MonthlyAvailableProductsCard() {
    const { data } = useQuery({
        queryKey: ["monthly-available-products"],
        queryFn: ProductsAvailable
    })

    return (
        <div className="flex pl-3 pr-7 gap-4 rounded-[20px] bg-white h-full items-center">
            <div className="bg-blue-light rounded-[12px] aspect-square w-[80px] h-[86px] flex items-center justify-center px-5 py-[23px]">
                <img src="src\assets\icon\store-04.svg" alt="" className="size-10" />
            </div>

            <div className="flex flex-col gap-2">
                <h2 className="title-lg text-gray-400">{data?.amount}</h2>
                <span className="body-xs text-gray-300">Produtos anunciados</span>
            </div>
        </div>
    )
}