'use client';
import Link from 'next/link';
import styles from '@/app/components/AuthForm.module.css'
import { SITE_LINKS } from '@/app/components/site_links';
import { useState } from 'react';
import { useUser } from '@/app/context/MainContext';
import { useRouter } from 'next/navigation';
import { createNewUser } from '@/services/userService'
import { NewUser } from '@/services/userService';

export default function RegisterForm() {
    const [registerError, setRegisterError] = useState<string | null>(null);
    const router = useRouter();

    const {setCurrentUser} = useUser();
    const handleSubmit = async (e : any) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const firstname = String(formData.get('firstname'));
        const lastname = String(formData.get('lastname'));
        const username = String(formData.get('username'));
        const email = String(formData.get('email'));
        const password = String(formData.get('password'));
        const confirmPassword = String(formData.get('confirm-password'));

        if (password !== confirmPassword) {
            setRegisterError("Passwords do not match.");
            return;
        }
        setRegisterError(null);
        try {
            const potentialNewUser : NewUser = {
                firstName: firstname,
                lastName: lastname,
                username: username,
                email: email,
                password: password
            };
            const userCreationAttempt = await createNewUser({ newUserForm: potentialNewUser });
            //console.log(JSON.stringify(userCreationAttempt));
            if (userCreationAttempt.error) {
                setRegisterError(userCreationAttempt.error);
            } else {
                if (userCreationAttempt.user) {
                    router.push('/login');
                }
            }
        } catch (e) {
            setRegisterError("Error registering new user: " + e);
            console.error("Error Registering new user: ", e);
        }
    }

    return (
        <div className={styles.AuthForm}>
            <form onSubmit={handleSubmit}>
                <div className={styles.formDetailsContainer}>
                    <p>Create Account</p>
                    <div className={styles.inLineDetails}>
                        <div className={styles.formInputDetail}>
                            <label htmlFor='register-firstname'>First Name</label>
                            <input id='register-firstname' name='firstname' type='text' required autoComplete='firstname'/>
                        </div>     
                        <div className={styles.formInputDetail}>
                            <label htmlFor='register-lastname'>Last Name</label>
                            <input id='register-lastname' name='lastname' type='text' required autoComplete='lastname'/>
                        </div>                        
                    </div>
                    <div className={styles.formInputDetail}>
                        <label htmlFor='register-username'>Username</label>
                        <input id='register-username' name='username' type='text' required autoComplete='username'/>
                    </div>
                    <div className={styles.formInputDetail}>
                        <label htmlFor='register-email'>Email Address</label>
                        <input id='register-email' name='email' type='email' required autoComplete='email'/>
                    </div>
                    <div className={styles.formInputDetail}>
                        <label htmlFor='register-password'>Password</label>
                        <input id='register-password' name='password' type='password' required
                            minLength={8} autoComplete='new-password'
                        />
                    </div>
                    <div className={styles.formInputDetail}>
                        <label htmlFor='register-confirm-password'>Confirm Password</label>
                        <input id='register-confirm-password' name='confirm-password' type='password' required
                            minLength={8} autoComplete='new-password'
                        />
                    </div>
                    {
                        registerError && (
                            <div className={styles.authError} role='alert'>
                                {registerError}
                            </div>
                        )
                    }
                    <button type='submit' className={styles.AuthButton}>Register</button>
                    <div className={styles.authPrompt}>
                        Already have an account?{' '}
                        <Link href={SITE_LINKS.login.href} className={styles.authLink}>
                            {SITE_LINKS.login.label}
                        </Link>
                    </div>
                </div>
            </form>
        </div>
    )
}
