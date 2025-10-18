import { useState } from "react"

const Eventos = () => {
    const [texto, setTexto] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [pais, setPais] = useState("");

    const cambiarTexto = () => {
        setMensaje("Texto ingresado: " + texto + " (" + texto.length + " caracteres)");
        setTexto("");
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1>Eventos</h1>
                    <h2>Evento onClick y onInput</h2>
                    <input type="text" className="form-control" value={texto} onInput={(e) => {setTexto(e.target.value)}}></input>
                    <p>{mensaje}</p>
                    <p><button className="btn btn-primary" onClick={cambiarTexto}>Cambiar Texto</button></p>
                    <h2>Evento onChange</h2>
                    <p><select className="form-select" onClick={(e) => {setPais(e.target.value)}} onChange={(e) => {setPais(e.target.value)}}>
                        <option value="Argentina">Argentina</option>
                        <option value="Chile">Chile</option>
                        <option value="Uruguay">Uruguay</option>
                        <option value="Colombia">Colombia</option>
                        <option value="México">México</option>
                    </select></p>
                    <p>País seleccionado <b>{pais}</b></p>
                </div>
            </div>
        </div>
    )
}

export default Eventos