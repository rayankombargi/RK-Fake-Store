'use server';
import axios from "axios";
import { apiUrl } from "@/lib/api";

export interface DeliveryMethod {
    id: string;
    label: string;
    description: string | null;
    cost: number;
    active: boolean;
}

export async function getDeliveryMethods() : Promise<DeliveryMethod[]> {
    try {
        const response = await axios.get(apiUrl('/delivery-methods'));
        return response.data;
    } catch (e) {
        console.error("Error fetching delivery methods: ", e);
        return [];
    }
}

export async function getDeliveryMethod(methodId : string) : Promise<DeliveryMethod | null> {
    try {
        const response = await axios.get(apiUrl(`/delivery-methods/${methodId}`));
        return response.data;
    } catch (e) {
        console.error("Error fetching delivery methods: ", e);
        return null;
    }
}