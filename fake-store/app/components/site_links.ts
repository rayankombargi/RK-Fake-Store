
export interface SiteLink {
    label: string,
    href: string
}

export const SITE_LINKS = {
    'home': {
        label: "Home",
        'href': '/'
    },
    'discover': {
        label: 'Discover',
        href: '/discover'
    },
    'login': {
        label: 'Login',
        href: '/login'
    },
    'register': {
        label: 'Register',
        href: '/register'
    },
    'cart': {
        label: 'Cart',
        href: '/cart'
    }
} satisfies Record<string, SiteLink>;