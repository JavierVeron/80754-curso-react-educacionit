import NavBar from "./components/Clase1/NavBar"
import Promo from "./components/Clase1/Promo"
import ThemeContextProvider from "./components/Clase5/context/ThemeContext"
import ThemedText from "./components/Clase5/ThemedText"

function Header () {
    return (
        <ThemeContextProvider>
            <div className="mb-5">
                <Promo />
                <NavBar />
                <ThemedText />
            </div>
        </ThemeContextProvider>
    )
}

export default Header