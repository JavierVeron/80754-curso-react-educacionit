import NavBar from "./components/Clase1/NavBar"
import Promo from "./components/Clase1/Promo"
import ThemeContextProvider from "./components/Clase5/context/ThemeContext"

function Header () {
    return (
        <ThemeContextProvider>
            <div className="mb-5">
                <Promo />
                <NavBar />
            </div>
        </ThemeContextProvider>
    )
}

export default Header