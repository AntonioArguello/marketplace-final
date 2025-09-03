import { api } from "@/lib/axios"

interface CreateNewSeller {
    name: string,
    phone: string,
    email: string,
    avatarId: string | null,
    password: string,
    passwordConfirmation: string
}

export async function createNewSeller(data: CreateNewSeller) {
    const response = await api.post("/sellers", data)
    return response
}