import { BrowserRouter, Routes, Route } from "react-router-dom"
import Cursos from "./components/Clase4/Cursos"
import Empleos from "./components/Clase4/Empleos"
import CorporateTrainning from "./components/Clase4/CorporateTrainning"
import Footer from "./Footer"
import Header from "./Header"
import Curso from "./components/Clase4/Curso"
import APIXml from "./components/Clase6/APIXml"
import APIFetch from "./components/Clase6/APIFetch"
import APIAxios from "./components/Clase6/APIAxios"

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path={"/"} element={<Cursos />} />
          <Route path={"/cursos"} element={<Cursos />} />
          <Route path={"/cursos/:id"} element={<Curso />} />
          <Route path={"/cursos/nivel/:idNivel"} element={<Cursos />} />
          <Route path={"/empleos"} element={<Empleos isLoggedIn={true} />} />
          <Route path={"/corporate"} element={<CorporateTrainning  isLoggedIn={false}/>} />
        </Routes>
        <APIAxios />
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
