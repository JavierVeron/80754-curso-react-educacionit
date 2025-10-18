import Promo from "./components/Clase1/Promo"
import Renderizacion from "./components/Clase2/Renderizacion"
import Curso from "./components/Clase1/Curso"
import NavBar from "./components/Clase1/NavBar"
import Props from "./components/Clase2/Props"
import Layout from "./components/Clase2/Layout"
import Estados from "./components/Clase2/Estados"
import Contador from "./components/Clase2/Contador"
import Eventos from "./components/Clase2/Eventos"
import CicloDeVida from "./components/Clase2/CicloDeVida"
import { useState } from "react"
import ConsumiAPI from "./components/Clase2/ConsumoAPI"

const Texto = () => {
  return (
    <p>Domina la librería JavaScript más demandada en la industria para el desarrollo front end y construye un proyecto con las mejores prácticas del mercado laboral.</p>
  )
}

function App() {
  const [visible, setVisible] = useState(true);
  let course = "React JS"

  const desmontarComponente = () => {
    setVisible(false);
  }

  return (
    <>
      <Promo />
      <NavBar />
      <Curso />
      {/* <Renderizacion /> */}
      {/* <Props academia={"Educación IT"} curso={course} precio={299999} duracion={2} /> */}
      {/* <Layout academia={"Educación IT"} curso={course} precio={299999} duracion={2} modoOscuro={false}>
        <h1>Educación IT</h1>
        <h3>Curso de React JS</h3>
        <Texto />
      </Layout> */}
      {/* <Estados /> */}
      {/* <Contador /> */}
      {/* <Eventos /> */}
      {visible ? <CicloDeVida texto={"useEffect"} /> : ""}
      <p><button className="btn btn-secondary" onClick={desmontarComponente}>Desmontar Componente</button></p>
      <ConsumiAPI />
    </>
  )
}

export default App
