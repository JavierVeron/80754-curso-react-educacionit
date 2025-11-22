import { Link } from "react-router-dom"
import { useContext } from "react"
import { ThemeContext } from "../Clase5/context/ThemeContext"
import Logo from "./Logo"

const NavBar = () => {
    const {darkMode, darkModeToggle} = useContext(ThemeContext);

    return (
        <div className={`container-fluid py-3 ${darkMode ? "text-white bg-secondary" : ""}`}>
            <div className="row">
                <div className="col-md-2">
                    <Logo />
                </div>
                <div className="col-md-8">
                    <div>
                        <ul className="nav">
                            <li className="nav-item">
                                <Link className={`nav-link active fw-bold ${darkMode ? "text-white" : ""}`} to={"/cursos"}>Cursos y Carreras</Link>
                            </li>
                            <li className="nav-item">
                                <Link className={`nav-link active fw-bold ${darkMode ? "text-white" : ""}`} to={"/empleos"}>Empleos</Link>
                            </li>
                            <li className="nav-item">
                                <Link className={`nav-link active fw-bold ${darkMode ? "text-white" : ""}`} to={"/corporate"}>Corporate Trainning</Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="col-md-2">
                    <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" role="switch" checked={darkMode} onChange={darkModeToggle} />
                        <label className="form-check-label">Modo Oscuro</label>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NavBar