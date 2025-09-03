import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface CategorySelectProps {
    value: string
    onChange: (value: string) => void
    categories?: object[]
    isLoading?: boolean
    disabled?: boolean
}

export function CategorySelect({ value, onChange, categories, isLoading, disabled }: CategorySelectProps) {
    if (isLoading) return <div>Carregando categorias...</div>

    return (
        <Select onValueChange={onChange} value={value} disabled={disabled}>
            <SelectTrigger>
                <SelectValue placeholder="Selecione uma categoria" />
            </SelectTrigger>
            <SelectContent>
                {categories?.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                        {category.title}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}