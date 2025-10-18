/* Opción #1 */
/* const Layout = (props) => {
    return (
        <div className="container my-5 p-5 text-white bg-secondary">
            <div className="row">
                <div className="col">
                    {props.children}
                </div>
            </div>
        </div>
    )
} */

/* Opción #2 */
const Layout = ({academia, curso, precio, modoOscuro, children}) => {
    return (
        <div className={`container my-5 p-5 ${modoOscuro ? "text-white bg-dark" : "text-dark"}`}>
            <div className="row">
                <div className="col">
                    {children}
                    <h1>{academia}</h1>
                    <p>{curso} ${precio}</p>
                </div>
            </div>
        </div>
    )
}

export default Layout