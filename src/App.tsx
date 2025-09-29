import './styles/theme.css'
import './styles/global.css'
import { Container } from './components/container';
import { Logo } from './components/logo';
import { Menu } from './components/menu';
import { CountDown } from './components/countDown';
import { DefaultInput } from './components/defaultInput';


export function App() {
    return <>
        <Container>
            <Logo/>
        </Container>

        <Container>
            <Menu/>
        </Container>

        <Container>
            <CountDown/>
        </Container>

        <Container>
            <form action="" className="form">
                <div className="formRow">
                    <DefaultInput labelText='Task' id='input' type='text'/>
                </div>
                <div className="formRow">
                    <p>Lorem ipsum dolor sit amet.</p>
                </div>
                <div className="formRow">
                    <p>Ciclos</p>
                    <p>0 0 0 0 0 0 0 0 0</p>
                </div>
                <div className="formRow">
                    <button>Iniciar</button>
                </div>
            </form>
        </Container>
    </>;
}

