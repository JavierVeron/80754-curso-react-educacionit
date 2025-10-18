import { useState } from "react";

const Estados = () => {
    //let curso = "JavaScript"
    const [curso, setCurso] = useState("JavaScript");
    const [texto, setTexto] = useState("Ingrese un texto...");

    const cambiarCurso = () => {
        //curso = "React JS";
        setCurso("React JS");
        console.log(curso);
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1>Estados (useState)</h1>
                    <p>{curso}</p>
                    <p><button className="btn btn-primary" onClick={cambiarCurso}>Cambiar Curso</button></p>
                    <p><input type="text" className="form-control" onInput={(e) => {setTexto(e.target.value)}} /></p>
                    <p className={texto.length > 10 ? "text-danger" : "text-secondary"}>{texto}</p>
                </div>
            </div>
        </div>
    )
}

export default Estados