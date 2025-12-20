import { AGREGAR_PRODUCTO, ELIMINAR_PRODUCTO } from "./CartTypes";

export const AGREGAR_PRODUCTO_ACTION = (id) => ({type:AGREGAR_PRODUCTO, payload:id});
export const ELIMINAR_PRODUCTO_ACTION = (id) => ({type:ELIMINAR_PRODUCTO, payload:id});