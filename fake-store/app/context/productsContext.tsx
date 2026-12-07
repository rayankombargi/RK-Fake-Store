'use client';

import { createContext, useContext, useState, ReactNode, Dispatch, useEffect } from "react";
import { SetStateAction } from "react";
import { Category, getCategories } from "@/services/categoryService";

export type SortOrderType =
    | "most_expensive"
    | "least_expensive"
    | "alphabetical_ascending"
    | "alphabetical_descending"


export interface FiltersState {
    sortOrder: SortOrderType,
    minPrice: number | null,
    maxPrice: number | null,
    itemsPerPage: number,
    setSortOrder: Function,
    setItemsPerPage: Function,
    setMinPrice: Dispatch<SetStateAction<number | null>>,
    setMaxPrice: Dispatch<SetStateAction<number | null>>,
    categories:  Category[] | null,
    setCategories: Dispatch<SetStateAction<Category[] | null>>
}

const FiltersContext = createContext<FiltersState | null>(null);

export default function ProductsProvider({children} : {children : ReactNode}) {
    const [sortOrder, setSortOrder] = useState<SortOrderType>("alphabetical_ascending");
    const [minPrice, setMinPrice] = useState<number | null>(null);
    const [maxPrice, setMaxPrice] = useState<number | null>(null);
    const [itemsPerPage, setItemsPerPage] = useState(20);
    const [categories, setCategories] = useState<Category[] | null>(null);

    useEffect(() => {
        getCategories().then(setCategories);
    }, [])
    return (
        <FiltersContext.Provider value={{sortOrder, minPrice, maxPrice, itemsPerPage, setSortOrder, setItemsPerPage, setMinPrice, setMaxPrice, categories, setCategories}}>
            {children}
        </FiltersContext.Provider>
    )
}

export function useProductFilters() {
    const context = useContext(FiltersContext);
    if (!context) {
        throw ('useProductFilters must be used inside of DiscoverProvider');
    }
    return context
}
