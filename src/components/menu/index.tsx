import { TimerIcon, SunIcon, SettingsIcon, HouseIcon } from 'lucide-react'
import styles from './styles.module.css'

export function Menu(){
    return (
        <nav className={styles.menu}>
            <a className={styles.menuLink} href="#">
                <TimerIcon/>
            </a>
            <a className={styles.menuLink} href="#">
                <SunIcon/>
            </a>
            <a className={styles.menuLink} href="#">
                <SettingsIcon/>
            </a>
            <a className={styles.menuLink} href="#">
                <HouseIcon/>
            </a>
        </nav>
    )
}