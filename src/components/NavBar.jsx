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
                            <a className="nav-link active" href="#">Cursos y Carreras</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Empleos</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Corporate Trainning</a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default NavBar