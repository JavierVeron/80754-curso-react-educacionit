import { use, useState } from "react"

const Formularios = () => {
    const [email, setEmail] = useState("");
    const [contrasenia, setContrasenia] = useState("");
    const [error, setError] = useState(false);
    const [mensajeError, setMensajeError] = useState("");

    // Validación de Formulario desde JS con botón "button"
    /* const validarFormulario = () => {
        if (email == "") {
            setError(true);
            setMensajeError(<div className="alert alert-danger" role="alert">Complete el campo Email!</div>);
            return false;
        } else {
            setError(false);
        }

        if (contrasenia == "") {
            setError(true);
            setMensajeError(<div className="alert alert-danger" role="alert">Complete el campo Contraseña!</div>);
            return false;
        } else {
            setError(false);
        }

        console.log("Envío del Formulario");
        document.getElementById("form1").submit(); // Envío del Formulario
    } */
    
    // Validación de Formulario desde JS con botón "submit"
    const validarFormulario = (event) => {
        event.preventDefault(); // Detiene el envío del Formulario

        if (email == "") {
            setError(true);
            setMensajeError(<div className="alert alert-danger" role="alert">Complete el campo Email!</div>);
            return false;
        } else {
            setError(false);
        }

        if (contrasenia == "") {
            setError(true);
            setMensajeError(<div className="alert alert-danger" role="alert">Complete el campo Contraseña!</div>);
            return false;
        } else {
            setError(false);
        }

        console.log("Envío del Formulario");
        document.getElementById("form1").submit(); // Envío del Formulario
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-4 offset-md-4">
                    <h1>Formularios</h1>
                    <form id="form1" onSubmit={validarFormulario}>
                        <div className="mb-3">
                            <label className="form-label">Email *</label>
                            <input type="text" className="form-control" value={email} onInput={(e) => setEmail(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Contraseña *</label>
                            <input type="password" className="form-control" value={contrasenia} onInput={(e) => setContrasenia(e.target.value)} />
                        </div>
                        <button type="submit" className="btn btn-primary">Enviar</button>
                    </form>
                    <div className="my-3">{error && mensajeError}</div>
                </div>
            </div>
        </div>
    )
}

export default Formularios