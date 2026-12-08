import {getCategories} from '@/services/categoryService'

const validCategories = new Set (
    (await getCategories())
        ?.map((c) => c.value)
        .filter((v) => v !== 'all') ?? []
)

export function toCategory(value?: string | null): string | undefined {
    return value && validCategories.has(value) ? value : undefined;
}


export const routes = {
    home: '/',
    login: '/login',
    register: '/register',
    products: '/products',
    search: (search?: string) =>
        search ? `/products?search=${encodeURIComponent(search)}` : '/products',
    productsFilter: (category?: string | null, search?: string | null) => {
        const params = new URLSearchParams();
        const validCategory = toCategory(category);
        const trimmedSearch = search?.trim();
        if (validCategory) params.set('category', validCategory);
        if (trimmedSearch) params.set('search', trimmedSearch);
        const qs = params.toString();
        return qs ? `/products?${qs}` : '/products';
    },
    product: (id: number) => `/products/${id}`,
    wishlist: '/wishlist',
    cart: '/cart',
    checkout: '/checkout',
    successOrder: (orderId: string) => `/checkout/success/${orderId}`,
    orderReceipt: (orderId: string) => `/checkout/success/${orderId}/receipt` 
};