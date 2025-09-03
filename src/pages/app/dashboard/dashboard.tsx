import { MonthlyAvailableProductsCard } from "./monthly-available-products-card";
import { MonthlySoldProductsCard } from "./monthly-sold-products-card";
import { MonthlyViewedProductsCard } from "./monthly-visitors-card";
import { VisitorPerDayChart } from "./visitors-per-day-chart";

export function Dashboard() {

    return (
        <div className="flex flex-col items-center gap-20">
            <header className="flex flex-col w-[1030px] items-start gap-2">
                <h1 className="self-stretch title-md text-gray-500">Últimos 30 dias</h1>
                <p className="self-stretch body-sm text-gray-300">Confira as estatísticas da sua loja no último mês</p>
            </header>

            <div className="flex w-[1030px] h-[360px] items-start gap-6 shrink-0">
                <aside className="flex flex-col w-[239px] items-start gap-[15px] shrink-0 self-stretch">
                    <MonthlySoldProductsCard />

                    <MonthlyAvailableProductsCard />

                    <MonthlyViewedProductsCard />
                </aside>

                <VisitorPerDayChart />
            </div>
        </div>
    )
}