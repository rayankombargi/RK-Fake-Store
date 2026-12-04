'use client';
import Link from 'next/link';
import styles from '@/app/components/AuthForm.module.css'
import { SITE_LINKS } from '@/app/components/site_links';
import { login } from '@/services/userService';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { routes } from '@/app/utils/routes';
import { useUser } from '@/app/context/MainContext';

export default function LoginForm() {
    const router = useRouter();
    const {setCurrentUser} = useUser();
    const [loginError, setLoginError] = useState<string | null>(null);
    const handleSubmit = async (e : any) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const username = String(formData.get('username'));
        const password = String(formData.get('password'));
        try {
            const loginAttempt = await login({ username, password });
            if (loginAttempt?.error) {
                setLoginError(loginAttempt.error);
            } else {
                setLoginError(null);
                setCurrentUser(loginAttempt.user ?? null);
                router.push('/products');
            }
        } catch(error) {
            setLoginError("Error Logging in: " + error);
            console.error("Error Logging in: ", error);
        }
    }

    return (
        <div className={styles.AuthForm}>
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
                            <div className={styles.authError} role='alert'>
                                {loginError}
                            </div>
                        )
                    }
                    <button type='submit' className={styles.AuthButton}>Login</button>
                    <div className={styles.authPrompt}>
                        Don&apos;t have an account?{' '}
                        <Link href={SITE_LINKS.register.href} className={styles.authLink}>
                            {SITE_LINKS.register.label}
                        </Link>
                    </div>
                </div>
            </form>
        </div>

    )
}
