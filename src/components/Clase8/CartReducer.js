import cursosJSON from "../Clase4/cursos.json"
import { AGREGAR_PRODUCTO, ELIMINAR_PRODUCTO } from "./CartTypes";

const CartReducer = (state = {cursos:[]}, action) => {
    switch(action.type) {
        case AGREGAR_PRODUCTO:
            let curso;
            curso = state.cursos.find(item => item.id == action.payload);
            
            if (curso) {
                curso.cantidad++;
            } else {
                curso = cursosJSON.find(item => item.id == action.payload)
                curso.cantidad = 1;
                state.cursos.push(curso);
            }
            
            return {
                ...state,
                cursos:[...state.cursos]

            }
        case ELIMINAR_PRODUCTO:
            const cursosFiltrados = state.cursos.filter(item => item.id != action.payload);

            return {
                ...state,
                cursos:cursosFiltrados
            }
        default:
            return state;
    }
}

export default CartReducer