import './InputSelect.css'

const InputSelect = (props) => {



    return (
        <div className="input-select">
            <label>{props.label}</label>
            <select onChange={evento => props.onAltered(evento.target.value)} required={props.obrigatorio} value={props.valor}>
                <option value=""></option>
                {props.itens.map(item => <option key={item}>{item}</option>)}
            </select>
        </div>
    )
}

export default InputSelect
