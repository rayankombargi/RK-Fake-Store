import 'server-only';
import {cookies} from 'next/headers';
import { SESSION_COOKIE } from './session-cookie';
import { apiUrl } from "@/lib/api";
import { UserSession } from './userService';
import { redirect } from 'next/navigation';

const WEEK = 60 * 60 * 24 * 7;

export async function setSession(token : string) {
    (await cookies()).set(SESSION_COOKIE, 
        token, 
        {
            httpOnly: true,
            maxAge: WEEK,
            secure: true,
            path: '/',
            sameSite: 'lax',
        }
    )
}

export async function getSessionToken() {
    return (await cookies()).get(SESSION_COOKIE)?.value;
}

export async function clearSession() {
    (await cookies()).delete(SESSION_COOKIE);
}


export async function getCurrentUser() : Promise<UserSession | null> {
    const token = await getSessionToken();
    if (!token) {
        return null;
    }
    try {
        const res = await fetch(apiUrl('/auth/me'), {
            headers: {Authorization: `Bearer ${token}`},
            cache: 'no-cache',
        })
        if (!res.ok) {
            return null;
        } 
        return (await res.json()) as UserSession;
    } catch (error) {
        console.error("Error fetching current User: ", error)
        return null;
    }
}

export async function requireUser() : Promise<UserSession> {
    const user = await getCurrentUser();
    if (!user) redirect('/login');
    return user;
}