import axios from "axios";
    

export interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

export async function getProducts(): Promise<Product[]> {
    try {
        const response = await axios.get<Product[]>('https://fakestoreapi.com/products')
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
        const response = await axios.get<Product>(`https://fakestoreapi.com/products/${id}`)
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



