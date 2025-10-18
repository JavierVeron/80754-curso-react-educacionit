import { useEffect, useState } from "react"

const CicloDeVida = ({texto}) => {
    const [contador1, setContador1] = useState(0);
    const [contador2, setContador2] = useState(0);
    
    console.log("1- Montaje del Componente");

    /* Opción #1 => Sin dependencias (Array vacío) => Solo se ejecuta 1 sola vez */
    useEffect(() => {
        console.log("2- Actualización del Componente");

        return () => {
            console.log("3- Desmontaje del Componente"); // Solo se va a disparar cuando se desmonte el Componente
        }
    }, [])

    /* Opción #2 => Con dependencias (podemos pasar estados, props, variables) => Se va a ejecutar cuando las dependencias sufran modificaciones */
    /* useEffect(() => {
        console.log("2- Actualización del Contador #1");
    }, [contador1])

    useEffect(() => {
        console.log("2- Actualización del Contador #2");
    }, [contador2])

    useEffect(() => {
        console.log("2- Actualización de los Contadores");
    }, [contador1, contador2]) */

    /* Opción #3 => Sin dependecias (sin parámetros) => Está atento a cualquier cambio de prop, estado y/o variables. Se ejecuta todo el tiempo */
    /* useEffect(() => {
        console.log("2- Actualización del Componente");
    }) */

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1>Ciclo de Vida ({texto})</h1>
                    <p>Contador #1: <b>{contador1}</b></p>
                    <p><button className="btn btn-primary" onClick={() => {setContador1(contador1 + 1)}}>Incremtar Contador #1</button></p>
                    <p>Contador #2: <b>{contador2}</b></p>
                    <p><button className="btn btn-primary" onClick={() => {setContador2(contador2 + 1)}}>Incremtar Contador #2</button></p>
                </div>
            </div>
        </div>
    )
}

export default CicloDeVida