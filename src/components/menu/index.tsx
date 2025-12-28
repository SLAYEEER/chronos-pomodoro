import {MoonIcon, SunIcon, SettingsIcon, HouseIcon, HistoryIcon } from 'lucide-react'
import styles from './styles.module.css'
import { useEffect, useState } from 'react';

type AvailableThemes = 'dark' | 'light';

export function Menu(){
    const [theme, setTheme] = useState<AvailableThemes>(() => {
        const storageTheme = localStorage.getItem('theme') as AvailableThemes || 'dark'
        return storageTheme
    });
    function HandleClick (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
        event.preventDefault();
        setTheme(prevTheme => {
            const nextTheme = prevTheme === 'dark' ? 'light' : 'dark';
            return nextTheme
        })
    }
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);
    return (
        <nav className={styles.menu}>
            <a className={styles.menuLink} href="#" aria-label='Ir para a Home' title='Ir para a Home'>
                <HouseIcon/>
            </a>
            <a className={styles.menuLink} href="#" aria-label='Ver o histórico' title='Ver o histórico'>
                <HistoryIcon/>
            </a>
            <a className={styles.menuLink} href={"#"} aria-label='Mudar o Tema' title='Mudar o Tema' onClick={HandleClick}>
                
                {theme === 'dark'? <SunIcon/> : <MoonIcon/>}
                
            </a>
            <a className={styles.menuLink} href="#" aria-label='Ir para as Configurações'  title='Ir para as Configurações'>
                <SettingsIcon/>
            </a>
        </nav>
    )
}