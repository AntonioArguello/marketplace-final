import { Outlet } from "react-router";

export function AuthLayout() {
    return (
        <div className="flex w-[1366px] h-[768px] justify-center items-start">
            <div>
                <img src="src\assets\Logo.svg" alt="Logo Auth" className="mt-10 ml-10" />
                <img src="src\assets\Background.png" alt="Background" />
            </div>

            <div>
                <Outlet />
            </div>
        </div>
    )
}