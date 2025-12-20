import { Link, useParams } from "react-router-dom"
import cursosJSON from "./cursos.json"
import { useEffect, useState } from "react";
import GarantiaDeAprendizaje from "./GarantiaDeAprendizaje";
import { useDispatch, useSelector } from "react-redux";
import { AGREGAR_PRODUCTO_ACTION, ELIMINAR_PRODUCTO_ACTION } from "../Clase8/CartAction";

const Curso = () => {
    const [item, setItem] = useState({});
    const {id} = useParams();
    const carrito = useSelector((state) => state.cursos);
    const dispatch = useDispatch();

    useEffect(() => {
        id && setItem(cursosJSON.find(item => item.id == id));
    }, [id])

    const existeCursoCarrito = (id) => {        
        return carrito.some(item => item.id == id);
    }

    const agregarCurso = (id) => {
        dispatch(AGREGAR_PRODUCTO_ACTION(id));
    }

    const eliminarCurso = (id) => {
        dispatch(ELIMINAR_PRODUCTO_ACTION(id));
    }    

    if (item == undefined) {
        return (
            <div className="container-fluid my-5 py-5" style={{backgroundColor:"#15163d"}}>
                <div className="container py-5">
                    <div className="row">
                        <div className="col-md-9 text-white">
                            <h1>Error!</h1>
                            <h3>No existe el Curso que estás buscando!</h3>
                            <p className="my-5"><Link to={"/"} className="btn botonCurso fw-bold">Volver a la Página Principal</Link></p>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <>
            <div className="container-fluid my-5 py-5" style={{backgroundColor:"#15163d"}}>
                <div className="container py-5">
                    <div className="row">
                        <div className="col-md-9 text-white">
                            <nav aria-label="breadcrumb">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item text-white"><Link to={"/"}>Inicio</Link></li>
                                    <li className="breadcrumb-item text-white"><Link to={"/cursos"}>Cursos</Link></li>
                                    <li className="breadcrumb-item active text-white" aria-current="page">{item.nombre}</li>
                                </ol>
                            </nav>
                            <p><button className="btn btn-sm fw-bold botonCurso">Online en vivo</button></p>
                            <h1>{item.nombre}</h1>
                            <p>{item.descripcion}</p>
                            <p><button className="btn botonCurso fw-bold" onClick={() => {agregarCurso(item.id)}}>Agregar (+)</button> {existeCursoCarrito(item.id) && <button className="btn botonCurso fw-bold ml-2" onClick={() => {eliminarCurso(item.id)}}>Eliminar (-)</button>}</p>
                        </div>
                        <div className="col-md-3 py-3 text-white border border-success-subtle rounded-3">
                            <p><img src="https://static.educacionit.com/common/assets/partners/js-institute.svg" alt="Certificado" className="img-fluid" /></p>
                            <p><b>Duración:</b> {item.duracion} semanas<br/><b>Nivel:</b> {item.nivel}</p>
                        </div>
                    </div>
                </div>
            </div>
            <GarantiaDeAprendizaje />
        </>
    )
}

export default Curso