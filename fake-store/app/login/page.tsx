

import styles from './login.module.css'
import LoginForm from './components/LoginForm'

export default function Login() {
    return (
        <div className={styles.login}>
            <h1 className={styles.loginTitle}>Login</h1>
            <LoginForm/>
        </div>     
    )
}