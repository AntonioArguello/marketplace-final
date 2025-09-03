import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { useForm } from "react-hook-form";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { signIn } from "@/api/sessions/sign-in";

const signInSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
})

export function SignIn() {
    const form = useForm<z.infer<typeof signInSchema>>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: ""
        }
    })

    const { mutateAsync: authenticate } = useMutation({
        mutationFn: signIn
    })

    const navigate = useNavigate()

    async function handleSignIn(data: z.infer<typeof signInSchema>) {
        try {
            await authenticate({ email: data.email, password: data.password })

            navigate('/')
        } catch {
            console.log("Erro")
        }
    }

    function handleSignUp() {
        navigate("/sign-up")
    }

    return (
        <div className="flex p-6 h-[768px] w-[611px] justify-center">
            <div className="flex flex-col w-full py-18 px-20 justify-between rounded-4xl bg-white">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSignIn)} className="flex flex-col gap-12">
                        <header className="flex flex-col items-start gap-2 self-stretch text-gray-500">
                            <h1 className="title-lg">Acesse sua conta</h1>
                            <p>Informe seu e-mail e senha para entrar</p>
                        </header>

                        <div className="flex flex-col gap-5">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>E-MAIL</FormLabel>
                                        <FormControl>
                                            <Input type="email" placeholder="Seu e-mail cadastrado" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>SENHA</FormLabel>
                                        <FormControl>
                                            <Input type="password" placeholder="Sua senha de acesso" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>


                        <Button type="submit" className="h-14">Acessar</Button>
                    </form>
                </Form>

                <div className="flex flex-col gap-5">
                    <p>Ainda nao tem uma conta?</p>

                    <Button className="h-14 bg-white" variant={"outline"} onClick={handleSignUp}>Cadastrar</Button>
                </div>
            </div>
        </div>
    )
}