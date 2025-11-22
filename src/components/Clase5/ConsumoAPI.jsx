import ConsumoAPIDecorator from "./ConsumoAPIDecorator";

const ConsumiAPI = () => {
    const resultado = ConsumoAPIDecorator();

    return (
        <div className="container">
            <div className="row">
                {
                    resultado.map(item => (
                        <div key={item.id} className="col-md-3">
                            <div className="card mb-4 border-0 shadow-sm p-3 mb-5 bg-body-tertiary rounded">
                                <img src={item.image} className="img-fluid" alt={item.title} />
                                <div className="card-body">
                                    <h5 className="card-title">{item.title}</h5>
                                    <p className="card-text">${item.price}</p>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default ConsumiAPI