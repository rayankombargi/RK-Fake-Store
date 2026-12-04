import { error } from "console";

export interface OrderItem {
    id: number;
    title: string;
    price: number;
    quantity: number;
}

export interface Order {
    id: string;
    date: string;               // ISO string (new Date().toISOString()); a Date would not survive JSON.stringify/parse
    customer: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
    };
    billing: {
        street: string;
        city: string;
        state: string;
        zip: string;
    };
    payment: {
        brand: string;
        last4: string;
    };
    items: OrderItem[];
    subtotal: number;
    total: number;
    delivery_method_id: string;
    delivery_method: string;
    status: "pending" | "received";
}

export function createOrder(order : Order) {
    try {
        if (order) {
            const orderId = crypto.randomUUID().slice(0,8).toUpperCase();
            order.id = orderId; 
            console.log("Success");
            return { orderId: orderId};
        } else {
            throw new Error("Unsuccessful");
        }
        return;
    } catch(e) {
        console.error("Failed to create Order: ", e);
    }
}