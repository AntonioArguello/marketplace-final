import { ProductsViewPerDay } from "@/api/metrics/get-products-views-per-day";
import { useQuery } from "@tanstack/react-query";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

function formatViewsPerDay(data?: { date: string; amount: number }[]) {
    if (!data) return []
    return data.map(item => ({
        ...item,
        date: new Date(item.date).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit'
        })
    }))
}

export function VisitorPerDayChart() {
    const { data } = useQuery({
        queryKey: ['view-products'],
        queryFn: ProductsViewPerDay
    })

    const chartData = formatViewsPerDay(data?.viewsPerDay)

    return (
        < div className="flex flex-col col-span-9 px-6 pt-6 pb-5 gap-7 rounded-[20px] h-full w-full bg-white" >
            <header className="flex justify-between">
                <h2 className="title-sm text-gray-500">Visitantes</h2>
                <p>Data</p>
            </header>

            <ResponsiveContainer width="100%" height="100%" >
                <LineChart data={chartData}>
                    <XAxis dataKey="date" tickLine={false} axisLine={false} dy={14} />
                    <YAxis tickLine={false} axisLine={false} />
                    <Tooltip />
                    <Line type="natural" strokeWidth={2} dataKey="amount" />
                </LineChart>
            </ResponsiveContainer>
        </div >
    )
}
