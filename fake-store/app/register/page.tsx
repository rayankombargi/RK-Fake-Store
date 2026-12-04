import styles from './register.module.css'
import RegisterForm from './components/RegisterForm'

export default function Register() {
    return (
        <div className={styles.register}>
            <h1 className={styles.registerTitle}>Register</h1>
            <RegisterForm/>
        </div>
    )
}
