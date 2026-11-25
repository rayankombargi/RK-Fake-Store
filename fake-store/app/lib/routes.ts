export const routes = {
    home: '/',
    discover: '/discover',
    search: (search?: string) =>
        search ? `/discover?search=${encodeURIComponent(search)}` : '/discover',
    product: (id: number) => `/product?productId=${id}`,
    cart: '/cart',
};