import { useState } from "react";

interface Props {
    title: string;
    btnLabel: string;
    submitText: (task: string) => void;
    initialInput: string;
}

function AddTaskForm({title, btnLabel, submitText, initialInput}: Props) {
    
    const [text, setText] = useState(initialInput);
    
    return (
        <form className="text-form" action={() => submitText(text)}>
            <label className="input-box">
                <span className="form-label">{title}</span>
                <input className="form-input"
                type = "text" 
                value = {text}
                onChange={(e) => setText(e.target.value) }
                />
            </label>
            <div className="form-buttons">
            <button className="form-button" type = "button"
            onClick={() => {
                setText('');
            }}>
                reset
            </button>
            <button className="form-button" type = "submit">
                {btnLabel}
            </button>
            </div>
        </form>
    )
}

export default AddTaskForm
