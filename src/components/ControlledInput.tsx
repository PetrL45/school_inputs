import { useState, useId } from "react"

type ControlledInputPros = {
    label: string;
    defaultValue: string | undefined;
    onChange: (value: string | undefined) => void
}

const ControlledInput: React.FC<ControlledInputPros> = ({label, defaultValue, onChange}) =>{
    const id = useId();
    const [value, setValue] = useState<string | undefined>(defaultValue);
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value)
    }

    const validate = (value: string) => {
        return value.length > 3
    }

    return(
        <div>
            <label htmlFor={id}>{label}</label>
            <input id={id} type="text" value={value} onChange={handleChange} style={{backgroundColor: validate(value) ? "green" : "red", color: "white"}}/>
            <span>{value}</span>
            <span>{validate(value) ? "OK" : "X"}</span>
            <button onClick={() => {onChange(value)}}>Odeslat</button>
            <span>{id}</span>
        </div>
    )
}
export default ControlledInput;