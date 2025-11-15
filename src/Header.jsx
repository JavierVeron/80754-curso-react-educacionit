import NavBar from "./components/Clase1/NavBar"
import Promo from "./components/Clase1/Promo"

function Header () {
    return (
        <div className="mb-5">
            <Promo />
            <NavBar />
        </div>
    )
}

export default Header