import { createStore, applyMiddleware } from "redux"
import CartReducer from "./CartReducer";
import { AGREGAR_PRODUCTO, ELIMINAR_PRODUCTO, PRODUCTO_AGREGADO, PRODUCTO_ELIMINADO } from "./CartTypes";

const miMiddleWare = store => next => action => {    
    if (action.type == AGREGAR_PRODUCTO) {
        console.info(PRODUCTO_AGREGADO);
    }

    if (action.type == ELIMINAR_PRODUCTO) {
        console.warn(PRODUCTO_ELIMINADO);
    }

    next(action);
} 

const store = createStore(CartReducer, applyMiddleware(miMiddleWare));

export default store