const Curso = () => {
    return (
        <div className="container-fluid cursoColorFondo py-5">
            <div className="container">
                <div className="row">
                    <div className="col">
                        {/* Pathway */}
                        <nav aria-label="breadcrumb" style={{fontSize:"11px"}}>
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#" className="text-white">Inicio</a></li>
                                <li className="breadcrumb-item"><a href="#" className="text-white">Front End Developer</a></li>
                                <li className="breadcrumb-item text-white" aria-current="page">Curso de React.JS Developer</li>
                            </ol>
                        </nav>
                        {/* Valoración */}
                        <button className="btn botonVerdeNeon fw-bold">Online en vivo</button> <span className="verdeNeon fw-bold ms-3">4.62 (743 calificaciones)</span>
                        {/* Título */}
                        <h1 className="fw-bold text-white"><span className="h3 verdeNeon fw-bold">Curso de</span><br />React JS Developer</h1>
                        <p className="text-white">Domina la librería JavaScript más demandada en la industria para el desarrollo front end y construye un proyecto con las mejores prácticas del mercado laboral.</p>
                        {/* Fechas */}
                        <button className="btn btn-light fw-bold rounded-0">Ver Fechas</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Curso