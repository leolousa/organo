import './Form.css'
import InputText from '../InputText'
import InputSelect from '../InputSelect'
import Button from '../Button'
import { useState } from 'react'

const Form = (props) => {

    const [nome, setNome] = useState('')
    const [cargo, setCargo] = useState('')
    const [imagem, setImagem] = useState('')
    const [time, setTime] = useState('')
    
    const onSave = (event) => {
        event.preventDefault()
        props.aoColaboradorCadastrado({
            nome,
            cargo,
            imagem,
            time
        })
        setNome('')
        setCargo('')
        setImagem('')
        setTime('')
        //console.log('Form foi submetido! =>', nome, cargo, imagem, time)
    }

    return (
        <section className="formulario">
            <form onSubmit={onSave}>
                <h2>Preencha os dados para criar o Card do colaborador</h2>
                <InputText 
                    obrigatorio={true}
                    label="Nome"
                    placeholder="Digite o seu nome"
                    valor={nome}
                    onAltered={valor => setNome(valor)}
                />
                <InputText
                    obrigatorio={true}
                    label="Cargo"
                    placeholder="Digite o seu cargo"
                    valor={cargo}
                    onAltered={valor => setCargo(valor)}
                />
                <InputText
                    label="Imagem"
                    placeholder="Digite o endereço da imagem"
                    valor={imagem}
                    onAltered={valor => setImagem(valor)}
                />
                <InputSelect
                    obrigatorio={true}
                    label="Times"
                    itens={props.nomeTimes}
                    valor={time}
                    onAltered={valor => setTime(valor)}
                />
                <Button>Criar Card</Button>
            </form>
        </section>
    )
}

export default Form