'use server';
import {setSession, getCurrentUser, clearSession} from '@/services/session';
import { apiUrl } from '@/lib/api';

export interface User {
    id: number,
    firstName: string,
    lastName: string,
    username: string,
    email: string,
    password: string
}

export interface NewUser {
    firstName: string,
    lastName: string,
    username: string,
    email: string,
    password: string  
}

export interface UserSession {
    sub: number,
    username: string,
}

export interface LoginState {
    error?: string | null,
    user?: UserSession | null,
}
export interface SignUpState {
    error?: string | null,
    user?: User | null,  
}


export async function login({username, password} : {username: string, password: string}) :
Promise<LoginState>
{
    let res : Response;
    try {
        res = await fetch(apiUrl("/auth/login"), {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify({"username": username, "password": password})
        })
    } catch {
        return { error: "Couldn't reach the server. Please try again.", user: null };
    }
    if (res.status === 401 || res.status === 404) {
        return { error: "Invalid email, username or password.", user: null };
    } 
    if (!res.ok) {
        return {error: "Something went wrong. Please try again.", user: null};
    }
    const { access_token, user } = (await res.json()) as {
        access_token: string;
        user: { id: number, username: string };
    };    
    await setSession(access_token);

    return {user: await getCurrentUser()};
}

export async function logout() {
    await clearSession();
}

export async function fetchCurrentUser(): Promise<UserSession | null> {
    return await getCurrentUser()
}

export async function createNewUser({newUserForm} : {newUserForm : NewUser}) : Promise<SignUpState> {
    let res : Response;
    try {
        res = await fetch(apiUrl('/users'), {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify(
                {
                    "firstName": newUserForm.firstName,
                    "lastName": newUserForm.lastName,
                    "username": newUserForm.username,
                    "email": newUserForm.email,
                    "password": newUserForm.password
                }
            )
        })
    } catch {
        return { error: "Couldn't reach the server. Please try again.", user: null };
    }
    if (res.status === 401 || res.status === 404) {
        return { error: "Invalid email, username or password.", user: null };
    } 
    if (!res.ok) {
        const body = await res.text();
        console.error('createNewUser Failed', res.status, body);
        return { error: 'Something went wrong. Please try again.', user: null };
    }
    const user = ( await res.json()) as User
    return {error: null, user: user};
}