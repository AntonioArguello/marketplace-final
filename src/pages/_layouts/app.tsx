import { AppHeader } from "@/components/app-header";
import { Outlet } from "react-router";

export function AppLayout() {
    return (
        <div className="flex flex-col items-center w-[1366px] h-[1164px] gap-20">
            <AppHeader />

            <Outlet />
        </div>
    )
}