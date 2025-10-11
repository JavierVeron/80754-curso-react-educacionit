const Promo = () => {
    const estilos = {
        backgroundColor:"#3957f1",
        color:"white"
    }

    return (
        <div className="container-fluid" style={estilos}>
            <div className="row">
                <div className="col pt-3" style={{textAlign:"center"}}>
                    <p>¡Transforma tu vida profesional! 🚀 Aprovecha hasta 60% de descuento y 12 cuotas sin interés 🔥</p>
                </div>
            </div>
        </div>
    )
}

export default Promo