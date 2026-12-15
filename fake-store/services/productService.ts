
import axios from "axios";
import { apiUrl } from "@/lib/api";

export interface Product {
    id: number,
    title: string,
    price: number,
    description: string,
    categoryId: number,
    rating: number,
    ratingCount: number,
    stockQuantity: number,
    discountPercentage: number | null,
    image: string,
}

export interface ProductFilters {
    sortOrder : "best_rated" | "worst_rated" | "most_expensive" | "least_expensive" | "alphabetical_ascending" | "alphabetical_descending";
    cat : string | undefined;
    currentPage : number;
    itemsPerPage : number;
    minPrice : number | undefined;
    maxPrice : number | undefined;
}

export async function getProducts(): Promise<Product[]> {
    try {
        const response = await axios.get<Product[]>(apiUrl('/products'))
        if (response) {
            console.log(response.data);
        } else {
            throw ("Couldn't fetch products");
        }
        return response.data;
    } catch (e) {
        console.error("Error fetching products: ", e);
        return [];
    }
}

export async function getSingleProduct(id : number): Promise<Product | null> {
    try {
        const response = await axios.get<Product>(apiUrl(`/products/${id}`))
        if (response) {
            //console.log(response.data);
        } else {
            throw ("Couldn't fetch specific product");
        }
        return response.data;
    } catch (e) {
        console.error("Error fetching specific product: ", e);
        return null;
    }
}

export async function getFilteredProducts(filters : ProductFilters) : Promise<{items: Product[]; total: number}> {
    try {
        const response = await axios.post<{ items: Product[]; total: number }>(apiUrl('/products/filtered'), filters);
        return response.data;
    } catch (e) {
        console.error("Error fetching filtered products: ", e);
        return {items: [], total: 0};
    }
}

export async function getFilteredProductSearchResults(searchQuery : string) : Promise<Product[]> {
    try {
        const response = await axios.get<Product[]>(apiUrl(`/products/search/${encodeURIComponent(searchQuery)}`));
        if (response) {
            return response.data;
        } else {
            throw ("Couldn't fetch search results for products");
        }
    } catch (e) {
        console.error("Error fetching products search results: ", e);
        return [];
    }
}

export async function getProductsFromCart(cart: Record<number, number>): Promise<Product[]> {
    try {
        const ids = Object.keys(cart).map(Number);
        const results = await Promise.all(
            ids.map((id) => getSingleProduct(id))
        );
        
        return results.filter((p): p is Product => p !== null);
        

    } catch (e) {
        console.error("Error fetching set of products from indices: ", e);
        return [];
    }
}

export async function cartProductStockQuantity(id : number) : Promise<number> {
    try {
        const response = await axios.get<{ quantity_count: number }>(apiUrl(`/products/quantity/${id}`));
        const qty = response.data.quantity_count;
        return qty;
    } catch (e) {
        console.error("Error fetching quantity count of cart product: ", e)
        return 0;
    }
}

export function isInStock(product : Product | null) : boolean {
    if (product)
        return (product.stockQuantity > 0);
    return false;
}


export async function idInStock(id : number) {
    try {
        const response = await axios.get<{ quantity_count: number }>(apiUrl(`/products/quantity/${id}`));
        const qty = response.data.quantity_count;
        return qty > 0;
    } catch(e) {
        console.error("Error checking product in stock with id: ", e);
        return false;
    }
}

export function isOnSale(product : Product | null) : boolean {
    if (product)
        return (product.discountPercentage && product.discountPercentage > 0 || false)
    return false;
}


export function discountedPrice(product : Product) : number {
    if (product?.discountPercentage) {
        return (product.price * (100-product.discountPercentage) * 0.01);
    }
    
    return product.price;
}


