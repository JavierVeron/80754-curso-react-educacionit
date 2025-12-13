import { useState } from "react";
import { createStore } from "redux"


// Definimos el Reducer
const Counter = (state=0, action) => {
    switch(action.type) {
        case "INCREMENTAR":            
            return state + 1;
        case "DECREMENTAR":
            return state - 1;
        default:
            return state;
    }
}

const store = createStore(Counter);

const Contador = () => {
    const [contador, setContador] = useState(store.getState());

    const incrementar = () => {        
        store.dispatch({type:"INCREMENTAR"});
    }

    const decrementar = () => {
        store.dispatch({type:"DECREMENTAR"});
    }

    store.subscribe(() => {
        setContador(store.getState());
    })

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1>Contador Redux</h1>
                    <div className="btn-group" role="group">
                        <button type="button" className="btn btn-primary" onClick={decrementar}>-</button>
                        <button type="button" className="btn btn-primary">{contador}</button>
                        <button type="button" className="btn btn-primary" onClick={incrementar}>+</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contador