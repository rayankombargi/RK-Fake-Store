'use server';
import { apiUrl } from "@/lib/api";
import axios from "axios";

export interface Review {
    id: number;
    userId: number;
    productId: number;
    userRating: number;
    reviewTitle: string;
    reviewDescription: string;
    date: string;
}

export type NewReview = Omit<Review, "id" | "date">

export interface ReviewFilters {
    productId?: number;
    stars?: number;         // 1 to 5; 4 means 4.0 to 4.9
    sortOrder: "highest_rated" | "lowest_rated";
    currentPage: number;
    reviewsPerPage: number;
}

export async function getFilteredReviews(filters : ReviewFilters) : Promise<{items: Review[]; total: number}> {
    try {
        const response = await axios.post<{items: Review[]; total: number}>(apiUrl('/reviews/filtered'), filters);
        return response.data;
    } catch (e) {
        console.error("Error fetching filtered reviews: ", e);
        return {items: [], total: 0};
    }
}

export async function getReviews() : Promise<Review[]> {
    try {
        const response = await axios.get<Review[]>(apiUrl('/reviews'));
        return response.data;
    } catch (e) {
        console.error("Error fetching reviews: ", e);
        return [];
    }
}

export async function getProductReviews(productId : number) : Promise<Review[]> {
    try {
        const response = await axios.get<Review[]>(apiUrl(`/reviews/product/${productId}`));
        return response.data;
    } catch (e) {
        console.error("Error fetching product reviews: ", e);
        return [];
    }
}

export async function getReview(id : number) : Promise<Review | null> {
    try {
        const response = await axios.get<Review>(apiUrl(`/reviews/${id}`));
        return response.data;
    } catch (e) {
        console.error("Error fetching review: ", e);
        return null;
    }
}

export async function createReview(review : NewReview) : Promise<Review | null> {
    try {
        const response = await axios.post<Review>(apiUrl('/reviews'), review);
        return response.data;
    } catch (e) {
        console.error("Error creating review: ", e);
        return null;
    }
}

export async function updateReview(id : number, changes : Partial<NewReview>) : Promise<Review | null> {
    try {
        const response = await axios.put<Review>(apiUrl(`/reviews/${id}`), changes);
        return response.data;
    } catch (e) {
        console.error("Error updating review: ", e);
        return null;
    }
}

export async function deleteReview(id : number) : Promise<boolean> {
    try {
        await axios.delete(apiUrl(`/reviews/${id}`));
        return true;
    } catch (e) {
        console.error("Error deleting review: ", e);
        return false;
    }
}
