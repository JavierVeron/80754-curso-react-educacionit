/* Opción #1 => Props utilizamos como objeto */
/* const Layout = (props) => {
    return (
        <div className="container-fluid p-5 bg-secondary text-white">
        <div className="row">
        <div className="col">
        {props.children}
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Hic omnis a vitae, maiores velit harum consequatur accusantium culpa magni qui impedit dolores porro iste commodi illum laboriosam voluptas! Enim, alias!</p>
        </div>
        </div>
        </div>
    )
} */
       
import BaseLayout from "./BaseLayout"

/* Opción #2 => Desestructuramos las Props en el encabezado de la función */
const Layout = ({children}) => {
    return (
        <BaseLayout clases={"container-fluid p-5 bg-secondary text-dark"}>
            {children}
        </BaseLayout>
    )
}

export default Layout