import { useEffect } from "react";
import { useNavigate } from "react-router-dom"

const CorporateTrainning = ({isLoggedIn}) => {
    const navigate = useNavigate();

    useEffect(() => {
        if (!isLoggedIn) {
            navigate("/", {replace:true});
        }
    }, [])

    return (
        <div className="container-fluid py-5 fondoCorporate">
            <div className="row py-5">
                <div className="col text-center text-white py-5">
                    <h1 className="text-shadow">Corporate Trainning</h1>
                    <p className="text-shadow">Potencia el conocimiento de tu equipo</p>
                </div>
            </div>
        </div>
    )
}

export default CorporateTrainning