import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { useForm } from "react-hook-form"
import { useSearchParams } from "react-router"

type FormData = {
    search: string,
    status: string
}

export function ProductsFilter() {
    const form = useForm<FormData>({
        defaultValues: {
            search: "",
            status: ""
        }
    })

    const [, setSearchParams] = useSearchParams()

    function onSubmit(data: FormData) {
        const params = new URLSearchParams()
        if (data.search) params.set("search", data.search)
        if (data.status) params.set("status", data.status)
        setSearchParams(params)
        form.reset({ search: "", status: "" })
    }

    return (
        <div className="flex flex-col w-[327px] p-6 gap-6 bg-white rounded-3xl">
            <h3 className="self-stretch title-sm text-gray-300">Filtrar</h3>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col items-start gap-10">
                    <div className="flex flex-col gap-5 w-full">
                        <FormField
                            control={form.control}
                            name="search"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input placeholder="Pesquisar" {...field} />
                                    </FormControl>
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="status"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Select onValueChange={field.onChange} value={field.value || ""}>
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Status" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="available">Anunciado</SelectItem>
                                                <SelectItem value="sold">Vendido</SelectItem>
                                                <SelectItem value="cancelled">Cancelado</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                    </div>

                    <Button type="submit" className="w-full h-14">Aplicar filtro</Button>
                </form>
            </Form>
        </div>
    )
}