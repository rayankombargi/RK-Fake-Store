import { error } from "console";
import axios from "axios";
import { apiUrl } from "@/lib/api";
import { notFound } from "next/navigation";


export interface OrderItem {
    id: number;
    orderId: string;
    productId: number | null;
    title: string;
    price: number;
    quantity: number;
}


export interface Order {
    id: string;
    userId: number | null;
    date: string;

    customerFirstName: string;
    customerLastName: string;
    customerEmail: string;
    customerPhone: string;

    billingStreet: string;
    billingCity: string;
    billingState: string;
    billingZip: string;

    paymentBrand: string;
    paymentLast4: string;

    subtotal: number;
    deliveryCost: number;
    total: number;
    deliveryMethodId: string;
    deliveryMethod: string;

    status: "pending" | "received";

    items: OrderItem[];
}

export type NewOrder = Omit<Order, "id" | "date" | "status" | "items"> & {
    items: Omit<OrderItem, "id" | "orderId">[];
};

export async function createOrder(order : NewOrder) : Promise<string | null> {
    try {
        if (order) {
            const response = await axios.post(apiUrl(`/orders/customer`), {
                userId: order.userId,
                customer: { firstName: order.customerFirstName, lastName: order.customerLastName,
                            email: order.customerEmail, phone: order.customerPhone },
                billing:  { street: order.billingStreet, city: order.billingCity,
                            state: order.billingState, zip: order.billingZip },
                payment:  { brand: order.paymentBrand, last4: order.paymentLast4 },
                deliveryMethodId: order.deliveryMethodId,
                items: order.items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
                } 
            )
            console.log("Success")
            return response.data.orderId;
        } else {
            throw new Error("Unsuccessful");
        }
    } catch(e) {
        console.error("Failed to create Order: ", e);
        return null;
    }
}

export async function getOrder(orderId : string) : Promise<Order | null> {
    try {
        const response = await axios.get<Order>(apiUrl(`/orders/${orderId}`));
        if (!response) throw new Error('Could not fetch the order')
        return response.data;
    } catch (error) {
        console.error('Failed to fetch order', error)
        return null;
    }
}