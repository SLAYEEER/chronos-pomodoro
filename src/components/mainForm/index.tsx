import { Cycles } from "../cycles";
import { DefaultButton } from "../defaultButton";
import { DefaultInput } from "../defaultInput";

export function MainForm () {
    return (
        <form action="" className="form">
            <div className="formRow">
                <DefaultInput placeholder='digite algo...' labelText='task' id='input' type='text'/>
            </div>
            <div className="formRow">
                <p>O proximo estado é 25min</p>
            </div>
            <div className="formRow">
                <Cycles />
            </div>
            <div className="formRow">
                <DefaultButton/>
            </div>
        </form>
    )
}