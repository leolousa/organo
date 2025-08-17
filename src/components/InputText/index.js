import './InputText.css'

const InputText = (props) => {

    // Modifica a propriedade passada
    const phmod = `${props.placeholder}...`;

   
    const onDigit = (evento) => {
        props.onAltered(evento.target.value)
    }

    return (
        <div className="input-text">
            <label>{props.label}</label>
            <input value={props.valor} onChange={onDigit} required={props.obrigatorio} placeholder={phmod} />
        </div>
    )
}

export default InputText