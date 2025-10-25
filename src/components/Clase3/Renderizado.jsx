const Renderizado = ({estaLogueado}) => {
    // Tablas de Verdad
    /* AND (Y)
    V y V => V
    V y F => F
    F y V => F
    F y F => F 

    OR (O)
    V o V => V
    V o F => V
    F o V => V
    F o F => F */

    let aMostrar;
    // Defino un array simple
    const productos = ["Coca Cola", "Pepsi", "Sprite", "Seven Up", "Coca Cola"];
    // Defino un array de objetos
    const productos2 = [
        {id:1, nombre:"Gaseosa pomelo Paso de los Toros 2,25 lts", marca:"Paso De Los Toros", precio:3225, imagen:"https://carrefourar.vtexassets.com/arquivos/ids/308955-1600-auto?v=638146793744370000&width=1600&height=auto&aspect=true", sinAzucar:false},
        {id:2, nombre:"Gaseosa cola Coca Cola sabor original 2,25 lts", marca:"Coca Cola", precio:3600, imagen:"https://carrefourar.vtexassets.com/arquivos/ids/332148-1600-auto?v=638211437412370000&width=1600&height=auto&aspect=true", sinAzucar:false},
        {id:3, nombre:"Gaseosa cola Coca Cola Zero 2,25 lts", marca:"Coca Cola", precio:3600, imagen:"https://carrefourar.vtexassets.com/arquivos/ids/395283-1600-auto?v=638326494223030000&width=1600&height=auto&aspect=true", sinAzucar:false},
        {id:4, nombre:"Gaseosa cola Pepsi Black pet 2 lts", marca:"Pepsi", precio:2624.75, imagen:"https://carrefourar.vtexassets.com/arquivos/ids/683887-1600-auto?v=638889851919600000&width=1600&height=auto&aspect=true", sinAzucar:true}
    ]
    // Filtrar los productos donde su precio sea mayor a 3000
    /* const productosFiltrados = productos2.filter(item => item.precio > 3000) */
    // Filtrar los productos donde no tengan azucar
    const productosFiltrados = productos2.filter(item => item.sinAzucar)


    if (estaLogueado) {
        aMostrar = <div className="alert alert-primary" role="alert">Estamos cursando React JS! 😀</div>
    } else {
        aMostrar = <div className="alert alert-danger" role="alert">Estamos cursando React JS! 😂</div>
    }

    if (!estaLogueado) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col text-center">
                        <h1 className="fw-bold">Error! Debe iniciar sesión para comenzar!</h1>
                        <p><button className="btn btn-primary">Iniciar Sessión</button></p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1>Renderizado</h1>
                    {/* {aMostrar} */}
                    
                    {/* Renderizado con operador and && */}
                    {/* {estaLogueado && aMostrar} */}
                    
                    {/* Renderizado con operador ternario => condición ? parte verdadera : parte falsa */}
                    {/* {estaLogueado ? <div className="alert alert-primary" role="alert">Estamos cursando React JS! 😀</div> : <div className="alert alert-danger" role="alert">Estamos cursando React JS! 😂</div>}
                    {estaLogueado ? aMostrar : null} */}
                    
                    {/* Renderizado de listas simple, sin índice (no debe tener valores repetidos) */}
                    {/* <ul>
                        {
                            productos.map(item => (
                                <li key={item}>{item}</li>
                            ))
                        }
                    </ul> */}

                    {/* Renderizado de listas simple, con índice (en caso de tener valores repetidos) */}
                    {/* <ul>
                        {
                            productos.map((valor, indice) => (
                                <li key={indice}>{valor}</li>
                            ))
                        }
                    </ul> */}

                    {/* Renderizado de listas con objetos */}
                    <ul>
                        {
                            productos2.map(item => (
                                <li key={item.id}>{item.nombre} ${item.precio}</li>
                            ))
                        }
                    </ul>

                    {/* Renderizado de lista filtrada con objetos */}
                    <ul>
                        {
                            productosFiltrados.map(item => (
                                <li key={item.id}>{item.nombre} ${item.precio}</li>
                            ))
                        }
                    </ul>

                </div>
            </div>
        </div>
    )
}

export default Renderizado