import { api } from "@/lib/axios";

export type ChangeStatus = 'available' | 'cancelled' | 'sold';

export async function changeProductStatus(id: string, status: ChangeStatus) {
    await api.patch(`/products/${id}/${status}`)
}