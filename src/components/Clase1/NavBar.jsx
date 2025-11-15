import { Link } from "react-router-dom"
import Logo from "./Logo"

const NavBar = () => {
    return (
        <div className="container-fluid py-3">
            <div className="row">
                <div className="col-md-2">
                    <Logo />
                </div>
                <div className="col-md-10">
                    <ul className="nav">
                        <li className="nav-item">
                            <Link className="nav-link active fw-bold" to={"/cursos"}>Cursos y Carreras</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link fw-bold" to={"/empleos"}>Empleos</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link fw-bold" to={"/corporate"}>Corporate Trainning</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default NavBar