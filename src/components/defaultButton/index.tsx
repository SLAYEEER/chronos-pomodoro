import { CirclePlayIcon, StopCircleIcon } from 'lucide-react';
import styles from './styles.module.css';
import { useState } from 'react';
type Availablebuttons = 'red' | 'green';


export function DefaultButton () {
    const [botaoCor, setButton] = useState<Availablebuttons>('green');
    function HandleClick (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
        event.preventDefault()
        setButton((prevState) => {
            const nextState = prevState === 'red' ? 'green' : 'red';
            return nextState
        })
    }
    return (
        <>
            <button className={`${styles.button} ${styles[botaoCor]}`} onClick={HandleClick}>
                {botaoCor === 'red'? <StopCircleIcon/> : <CirclePlayIcon/>}
            </button>
        </>
    );
}