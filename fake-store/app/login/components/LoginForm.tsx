'use client';
import Link from 'next/link';
import styles from './LoginForm.module.css'
import { SITE_LINKS } from '@/app/components/site_links';
import { login } from '@/app/services/userService.ts';
import { useRouter } from 'next/navigation';
import { routes } from '@/app/utils/routes';
import { useState } from 'react';

export default function LoginForm() {

    const router = useRouter();
    const [loginError, setLoginError] = useState<string | null>(null);
    const handleSubmit = async (e : any) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const username = String(formData.get('username'));
        const password = String(formData.get('password'));
        try {
            const token = await login({ username, password });
            if (token) {
                setLoginError(null);
                router.push(routes.products);
            } else {
                throw new Error("Incorrect username or password.");
            }
        } catch(error) {
            setLoginError("Incorrect username or password.");
            console.error("Error Logging in: ", error);
        }
    }

    return (
        <div className={styles.LoginForm}>
            <form onSubmit={handleSubmit}>
                <div className={styles.formDetailsContainer}>
                    <p>Login</p>
                    <div className={styles.formInputDetail}>
                        <label htmlFor='login-username'>Username</label>
                        <input id='login-username' name='username' type='username' required autoComplete='username'/>
                    </div>
                    <div className={styles.formInputDetail}>
                        <label htmlFor='login-password'>Password</label>
                        <input id='login-password' name='password' type='password' required
                            autoComplete='current-password'
                        />
                    </div>
                    {
                        loginError && (
                            <div className={styles.loginError} role='alert'>
                                {loginError}
                            </div>
                        )
                    }
                    <button type='submit' className={styles.LoginButton}>Login</button>
                    <div className={styles.registerPrompt}>
                        Don&apos;t have an account?{' '}
                        <Link href={SITE_LINKS.register.href} className={styles.registerLink}>
                            {SITE_LINKS.register.label}
                        </Link>
                    </div>
                </div>
            </form>
        </div>

    )
}
