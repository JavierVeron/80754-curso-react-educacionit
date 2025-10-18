/* Componentes Internos (solo pueden ser accedidos desde acá) */
const EstaLogueado = () => {
    return (
        <div className="alert alert-success" role="alert">Está <b>Logueado</b>!</div>
    )
}

const NoEstaLogueado = () => {
    return (
        <div className="alert alert-danger" role="alert">No, no está <b>Logueado</b>!</div>
    )
}

const Renderizacion = () => {
    let curso = "React JS";
    let estaLogueado = true;
    const bebidas = ["Coca Cola", "Pepsi", "Coca Cola Zero", "Pepsi Max", "Sprite", "Sprite Zero", "Seven Up", "Seven Up Light"];
    const productos = [
        {id:1, nombre:"Gaseosa pomelo Paso de los Toros 2,25 lts", marca:"Paso De Los Toros", precio:3225, imagen:"https://carrefourar.vtexassets.com/arquivos/ids/308955-1600-auto?v=638146793744370000&width=1600&height=auto&aspect=true"},
        {id:2, nombre:"Gaseosa cola Coca Cola sabor original 2,25 lts", marca:"Coca Cola", precio:3600, imagen:"https://carrefourar.vtexassets.com/arquivos/ids/332148-1600-auto?v=638211437412370000&width=1600&height=auto&aspect=true"},
        {id:3, nombre:"Gaseosa cola Coca Cola Zero 2,25 lts", marca:"Coca Cola", precio:3600, imagen:"https://carrefourar.vtexassets.com/arquivos/ids/395283-1600-auto?v=638326494223030000&width=1600&height=auto&aspect=true"},
        {id:4, nombre:"Gaseosa cola Pepsi Black pet 2 lts", marca:"Pepsi", precio:2624.75, imagen:"https://carrefourar.vtexassets.com/arquivos/ids/683887-1600-auto?v=638889851919600000&width=1600&height=auto&aspect=true"}
    ]

    /* Rendering Condicional #4 */
    if (!estaLogueado) {
        return (
            <NoEstaLogueado />
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1>Renderización</h1>
                    {/* JSX */}
                    <p>Estamos en el Curso de <b>{curso}</b></p>
                    {/* Rendering Condicional #1 */}
                    <p>{estaLogueado ? "Está Logueado" : "No, no está Logueado"}!</p>
                    {/* Rendering Condicional #2 */}
                    {estaLogueado ? <h2>Está Logueado!</h2> : <p>No, no está Logueado!</p>}
                    {/* Rendering Condicional #3 */}
                    {estaLogueado ? <EstaLogueado /> : <NoEstaLogueado />}
                    {/* Renderizado de Elementos de un Array (Mapeo o Mapping) */}
                    <ul>
                        {
                            bebidas.map(item => (
                                <li key={item}>{item}</li>
                            ))
                        }
                    </ul>
                    <ul className="list-group list-group-flush">
                        {
                            bebidas.map(item => (
                                <li key={item} className="list-group-item">{item}</li>
                            ))
                        }
                    </ul>
                </div>
            </div>
            <div className="row my-2">
                {
                    productos.map(item => (
                        <div className="col">
                            <div className="card">
                                <img src={item.imagen} className="card-img-top" alt={item.nombre} />
                                <div className="card-body">
                                    <p className="card-text"><b className="text-danger">${item.precio}</b></p>
                                    <p className="card-text text-secondary">{item.nombre}</p>
                                    <p className="card-text text-secondary fw-light">{item.marca.toUpperCase()}</p>
                                </div>
                            </div>
                        </div>
                    ))
                }

            </div>
        </div>
    )
}

export default Renderizacion