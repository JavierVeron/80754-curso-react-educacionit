import { useState } from "react";
import { createStore } from "redux"

const tasks = [
    {id:1, nombre:"Levantarse de la Cama", completada:true, productiva:"SI"},
    {id:2, nombre:"Desayunar", completada:true, productiva:"SI"},
    {id:3, nombre:"Cursar React JS", completada:false, productiva:"SI"},
    {id:4, nombre:"Ir al Gym", completada:false, productiva:"NO"},
    {id:5, nombre:"Almorzar", completada:true, productiva:"NO"},
    {id:6, nombre:"Mirar Netflix", completada:false, productiva:"NO"}
]

const tasksReducer = (state=tasks, action) => {
    switch(action.type) {
        case "TODAS":
            return {
                ...state,
                filtro:tasks
            }
        case "COMPLETADAS":
            return {
                ...state,
                filtro:tasks.filter(item => item.completada)
            }
        case "NO_COMPLETADAS":
            return {
                ...state,
                filtro:tasks.filter(item => !item.completada)
            }
        case "PRODUCTIVAS":
            return {
                ...state,
                filtro:tasks.filter(item => item.productiva == action.payload)
            }
        default:
            return {
                ...state,
                filtro:tasks
            }
    }
}

const store = createStore(tasksReducer);

const Tareas = () => {
    const [items, setItems] = useState(store.getState().filtro);

    const todas = () => {
        store.dispatch({type:"TODAS"});
    }

    const completadas = () => {
        store.dispatch({type:"COMPLETADAS"});
    }

    const noCompletadas = () => {
        store.dispatch({type:"NO_COMPLETADAS"});
    }

    const productivas = () => {
        store.dispatch({type:"PRODUCTIVAS", payload:"SI"});
    }

    store.subscribe(() => {
        setItems(store.getState().filtro);
    })

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1>Tareas Redux</h1>
                    <div className="btn-group" role="group">
                        <button type="button" className="btn btn-primary" onClick={todas}>Todas</button>
                        <button type="button" className="btn btn-primary" onClick={completadas}>Completadas</button>
                        <button type="button" className="btn btn-primary" onClick={noCompletadas}>No Completadas</button>
                        <button type="button" className="btn btn-primary" onClick={productivas}>Productivas</button>
                    </div>
                    <ul className="list-group my-3">
                        {
                            items.map(item => (
                                <li key={item.id} className={`list-group-item ${item.completada ? "text-decoration-line-through" : ""}`}>{item.nombre}</li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Tareas