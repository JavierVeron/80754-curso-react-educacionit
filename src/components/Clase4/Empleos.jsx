import { Navigate } from "react-router-dom";

const Empleos = ({isLoggedIn}) => {    
    if (!isLoggedIn) {
        return (
            <>
                <Navigate to={"/"} />
            </>
        )
    }

    return (
        <div className="container-fluid py-5 fondoEmpleo">
            <div className="row py-5">
                <div className="col text-center text-white py-5">
                    <h1 className="text-shadow">Empleos IT</h1>
                    <p className="text-shadow">+1500 búsquedas laborales activas</p>
                </div>
            </div>
        </div>
    )
}

export default Empleos