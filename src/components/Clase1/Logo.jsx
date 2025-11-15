import { Link } from "react-router-dom"

const Logo = () => {
    return (
        <Link to={"/"}>
            <img src="https://static.educacionit.com/educacionit/assets/imagotype-it-fill-v2-color.svg" alt="Educación IT" />
        </Link>
    )
}

export default Logo