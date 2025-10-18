import imagen from "../assets/certificado.svg"

const Certificado = () => {
    let certifcaTusConocimientos = "Certifica tus conocimientos"

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-9">
                    <h2 className="text-primary fw-bold">{certifcaTusConocimientos.toUpperCase()}</h2>
                    <p>Tu certificado de EducaciónIT está respaldado por las más de 9.000 empresas que confían en nosotros para capacitar y reclutar a sus colaboradores, en todo LATAM.</p>
                </div>
                <div className="col-md-3">
                    <img src={imagen} alt="Certificado" className="img-fluid" />
                </div>
            </div>
        </div>
    )
}

export default Certificado