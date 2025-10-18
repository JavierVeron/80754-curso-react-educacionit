/* Opción #1 recibiendo las Props como objetos */
/* const Props = (prop) => {
    console.log(prop);

    return (
        <div className="container">
            <div className="row">
                <div className="col">
                    <h1>Props</h1>
                    <p className="text-white bg-primary fw-bold p-3">{prop.academia}</p>
                    <p>Curso: <b>{prop.curso}</b></p>
                    <p>Precio: <b>${prop.precio}</b></p>
                </div>
            </div>
        </div>
    )
} */

const Curso = ({academy, course, price}) => {
    return (
        <div>
            <p className="text-white bg-primary fw-bold p-3">{academy}</p>
            <p>Curso: <b>{course}</b></p>
            <p>Precio: <b>${price}</b></p>
        </div>
    )
}

/* Opción #2 desestructurando las props del objeto */
const Props = ({academia, curso, precio}) => {
    return (
        <div className="container">
            <div className="row">
                <div className="col">
                    <h1>Props</h1>
                    <Curso academy={academia} course={curso} price={precio} />
                </div>
            </div>
        </div>
    )
}

export default Props