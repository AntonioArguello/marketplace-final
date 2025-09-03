import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";

import { uploadAttachments } from "@/api/attachments/upload-attachments";
import { createNewSeller } from "@/api/sellers/create-new-seller";

const signUpSchema = z.object({
    name: z.string().nonempty("Nome é obrigatório"),
    phone: z.string().nonempty("Telefone é obrigatório"),
    email: z.string().nonempty("E-mail é obrigatório").email("E-mail inválido"),
    avatarId: z.string(),
    password: z.string().nonempty("A senha é obrigatória"),
    passwordConfirmation: z.string().nonempty("A confirmação de senha é obrigatória")
}).refine((data) => data.password === data.passwordConfirmation, {
    message: "As senhas não conferem",
    path: ["passwordConfirmation"]
})

export function SignUp() {
    const form = useForm<z.infer<typeof signUpSchema>>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            name: "",
            phone: "",
            email: "",
            avatarId: "",
            password: "",
            passwordConfirmation: ""
        }
    })
    const [selectedFile, setSelectedFile] = useState<File[]>([])

    const navigate = useNavigate()

    const mutation = useMutation({
        mutationFn: createNewSeller,
        onSuccess: () => {
            navigate("/sign-in")
        },
        onError: (error) => {
            console.error("Error handling form submission", error)
        }
    })

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files
        if (files && files.length > 0) {
            setSelectedFile(Array.from(files))
        }
    }

    async function onSubmit(values: z.infer<typeof signUpSchema>) {
        try {
            if (selectedFile.length > 0) {
                const response = await uploadAttachments(selectedFile)
                values.avatarId = response.attachments[0].id
            }

            mutation.mutate(values)
        } catch (error) {
            console.error("Error uploading images:", error)
        }
    }

    return (
        <div className="flex p-6 h-[768px] w-[611px] justify-center">
            <div className="flex flex-col w-full py-18 px-20 rounded-4xl gap-20 bg-white">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-12 overflow-y-scroll">
                        <header className="flex flex-col items-start gap-2 self-stretch text-gray-500">
                            <h1 className="title-md">Crie sua conta</h1>
                            <p>Informe os seus dados pessoais e de acesso</p>
                        </header>

                        <section className="flex flex-col gap-5">
                            <h2 className="title-sm text-gray-500">Perfil</h2>

                            <FormField
                                control={form.control}
                                name="avatarId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormControl>
                                            <Input id="fileUpload" type="file" onChange={handleFileChange} />
                                        </FormControl>
                                        <FormControl>
                                            <Input type="hidden" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>NOME</FormLabel>
                                        <FormControl>
                                            <Input className="" placeholder="Seu nome completo" {...field} required />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="phone"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>TELEFONE</FormLabel>
                                        <FormControl>
                                            <Input placeholder="(00) 00000-0000" {...field} required />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </section>

                        <section className="flex flex-col gap-5">
                            <h2 className="title-sm text-gray-500">Acesso</h2>

                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>E-MAIL</FormLabel>
                                        <FormControl>
                                            <Input className="" placeholder="Seu e-mail de acesso" {...field} required />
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
                                            <Input className="" placeholder="Sua senha de acesso" type="password" {...field} required />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="passwordConfirmation"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>CONFIRMAR SENHA</FormLabel>
                                        <FormControl>
                                            <Input className="" placeholder="Confirme a senha" type="password" {...field} required />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </section>


                        <Button type="submit" className="h-14">Cadastrar</Button>
                    </form>
                </Form>

                <div className="flex flex-col gap-5">
                    <p>Já tem uma conta?</p>

                    <Button className="h-14 bg-white" variant={"outline"} onClick={() => navigate("/sign-in")}>Acessar</Button>
                </div>
            </div>
        </div>
    )
}