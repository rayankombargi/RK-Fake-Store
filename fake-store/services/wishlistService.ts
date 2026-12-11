'use server';
import { apiUrl } from '@/lib/api';
import axios from 'axios';
import { getSessionToken } from './session';


type WishlistRow = { productId: number };

async function authHeaders() {
    const token = await getSessionToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
}


export async function getUserWishlistItems(userId : number) : Promise<number[] | null> {
    try {
        const response = await axios.get<WishlistRow[]>(
            apiUrl(`/wishlist-items/fetch/${userId}`),
            { headers: await authHeaders() },
        );
        return response.data.map((item) => item.productId);
    } catch (e) {
        console.error("Error fetching wishlist: ", e);
        return null;
    }
}

export async function updateUserWishlistItems(userId : number, products : number[]) : Promise<number[] | null> {
    try {
        const response = await axios.post<WishlistRow[]>(
            apiUrl(`/wishlist-items/update/${userId}`),
            { products },
            { headers: await authHeaders() },
        );
        return response.data.map((item) => item.productId);
    } catch (e) {
        console.error("Error updating wishlist: ", e);
        return null;
    }
}
