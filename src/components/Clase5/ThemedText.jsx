import { ThemeContext } from "./context/ThemeContext"

const ThemedText = () => {
    return <ThemeContext.Consumer>
        {
            (value) => <p className="text-center">Esta activo el Modo Oscuro? <b>{value.darkMode ? "Sí" : "No"}</b></p>
        }
    </ThemeContext.Consumer>
}

export default ThemedText