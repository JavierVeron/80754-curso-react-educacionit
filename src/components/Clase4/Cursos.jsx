import { Link, useSearchParams } from "react-router-dom"
import cursosJSON from "./cursos.json"
import { useEffect, useState } from "react";

const Cursos = () => {
    const [items, setItems] = useState([]);
    const [params, setParams] = useSearchParams();
    const nivel = params.get("nivel");
    const categoria = params.get("categoria");    

    useEffect(() => {        
        if (nivel && categoria) {
            setItems(cursosJSON.filter(item => item.nivel == nivel && item.categoria == categoria));
        } else if (nivel) {            
            setItems(cursosJSON.filter(item => item.nivel == nivel));
        } else if (categoria) {
            setItems(cursosJSON.filter(item => item.categoria == categoria));
        } else {
            setItems(cursosJSON);
        }

    }, [nivel, categoria])

    if (items.length == 0) {
        return (
            <div className="container">
                <div className="row">
                    <h1 className="text-primary text-center mb-5">Error!</h1>
                    <h3 className="text-center">No se encontraron Cursos y Carreras con ese filtro!</h3>
                    <p className="text-center my-5"><Link to={"/"} className="btn btn-primary text-white fw-bold">Volver a la Página Principal</Link></p>
                </div>
            </div>
        )
    }
        
    return (
        <div className="container">
            <div className="row">
                <h1 className="text-primary text-center mb-5">Cursos y Carreras</h1>
                {
                    items.map(item => (
                        <div key={item.id} className="col-md-4">
                            <Link to={"/cursos/" + item.id} className="text-decoration-none">
                                <div className="card border-0 shadow p-3 mb-5 bg-body-tertiary rounded">
                                    <div className="card-body">
                                        <h5 className="card-title text-primary fw-bold">{item.nombre}</h5>
                                        <p className="card-text">{item.descripcion}</p>
                                    </div>
                                    <ul className="list-group list-group-flush">
                                        <li className="list-group-item"><span className="text-decoration-line-through">${item.precio}</span> ${item.precioDescuento}</li>
                                        <li className="list-group-item">Hasta 6 cuotas sin interés <b>${(item.precioDescuento/6).toFixed(2)}</b></li>
                                        <li className="list-group-item"><b>Duración:</b> {item.duracion} semanas</li>
                                    </ul>
                                    <div className="card-body">
                                        <p><b>Nivel: </b> <span className="text-uppercase fw-light">{item.nivel}</span></p>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Cursos