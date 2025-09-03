import { api } from "@/lib/axios";

interface UploadAttachmentsResponse {
    attachments: {
        id: string;
        url: string;
    }[];
}

export async function uploadAttachments(files: File[]): Promise<UploadAttachmentsResponse> {
    const formData = new FormData();
    files.forEach(file => formData.append("files", file));

    try {
        const response = await api.post("/attachments", formData);
        const attachments = response.data.attachments;
        return { attachments };
    } catch (error) {
        console.error("Error uploading images:", error);
        throw error;
    }
}