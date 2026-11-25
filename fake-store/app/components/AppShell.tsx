import { ReactNode } from "react";
import styles from './AppShell.module.css'

export default function AppShell({children} : {children: ReactNode}) {
    return (
        <body>
            <div className={styles.shell}>
                <main className={styles.main}>
                    {children}
                </main>
            </div>
        </body>

    )
}
