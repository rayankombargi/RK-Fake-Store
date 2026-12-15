
import axios from "axios";
import { apiUrl } from "@/lib/api";

export interface Category {
    id : number,
    label: string,
    value: string,
    tone: string,
}

export async function getCategories() : Promise<Category[] | null> {
    try {
        const response = await axios.get(apiUrl("/categories"));
        if (!response) {
            throw new Error("Failed to fetch categories");
        }
        return response.data;
    } catch (error) {
        console.error("Error fetching categories: ", error);
        return null;
    }
}

export async function getHomeCategories() : Promise<Category[] | null> {
    try {
        const response = await axios.get(apiUrl("/categories/home"));
        if (!response) {
            throw new Error("Failed to fetch home categories");
        }
        return response.data;
    } catch (error) {
        console.error("Error fetching home categories: ", error);
        return null;
    }
}

export async function getCategory(id : number) : Promise<Category | null> {
    try {
        const response = await axios.get(apiUrl(`/categories/${id}`));
        if (!response) {
            throw new Error("Failed to fetch category");
        }
        return response.data;
    } catch (error) {
        console.error(`Error fetching category of id=${id}: `, error);
        return null;
    }
}
export async function createNewCategory(cat : Category) : Promise<Category | null> {
    try {
        const response = await axios.post(apiUrl('/categories'), cat);
        if (!response) {
            throw new Error("Failed to create category");
        }
        return response.data;
    } catch (error) {
        console.error('Error creating category: ', error);
        return null;
    }
}

export async function updateCategory(id : number, cat : Category) : Promise<Category | null> {
    try {
        const response = await axios.put(apiUrl(`/categories/${id}`), cat);
        if (!response) {
            throw new Error("Failed to update category");
        }
        return response.data;
    } catch (error) {
        console.error(`Error updating category of id=${id}: `, error);
        return null;
    }
}

export async function deleteCategory(id : number) {
    try {
        const response = await axios.delete(apiUrl(`/categories/${id}`));
        if (!response) {
            throw new Error("Failed to delete category");
        }
        return response.data;
    } catch (error) {
        console.error(`Error deleting category of id=${id}: `, error);
        return null;
    }
}