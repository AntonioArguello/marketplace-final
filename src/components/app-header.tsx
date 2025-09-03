import { useNavigate } from "react-router";

import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";

import { signOut } from "@/api/sessions/sign-out";
import { useQuery } from "@tanstack/react-query";
import { getSellerProfile, type GetSellerProfile } from "@/api/sellers/get-seller-profile";

export function AppHeader() {
    const { data } = useQuery<GetSellerProfile>({
        queryKey: ["get-seller-profile"],
        queryFn: getSellerProfile
    })

    const navigate = useNavigate()

    function handleSignOut() {
        signOut()
        navigate('/sign-in')
    }

    return (
        <div className="flex items-center justify-between w-[1366px] h-20 border-b-2">
            <div>
                <img src="src\assets\LogoApp.svg" alt="Logo do app" />
            </div>

            <nav className="inline-flex items-center gap-2">
                <Button variant={"ghost"} onClick={() => navigate("/")}>Dashboard</Button>

                <Button variant={"ghost"} onClick={() => navigate("/products")}>Produtos</Button>
            </nav>

            <div className="flex items-center gap-4">
                <Button onClick={() => navigate("/new-product")}>Novo produto</Button>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button className="size-12">Menu</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem>
                            {data?.seller.avatar?.url ? (
                                <img src={data.seller.avatar.url} alt="" className="size-8" />
                            ) : (
                                <img src="src\assets\LogoApp.svg" alt="Avatar padrão" className="size-8" />
                            )}
                            <p>{data?.seller.name}</p>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleSignOut}>Sair</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
    )
}