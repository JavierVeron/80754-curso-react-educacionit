import { BrowserRouter, Routes, Route, useRoutes } from "react-router-dom"
import Cursos from "./components/Clase4/Cursos"
import Empleos from "./components/Clase4/Empleos"
import CorporateTrainning from "./components/Clase4/CorporateTrainning"
import Footer from "./Footer"
import Header from "./Header"
import Curso from "./components/Clase4/Curso"
import Layout from "./components/Clase5/Layout"
import GarantiaDeAprendizaje from "./components/Clase4/GarantiaDeAprendizaje"
import PostList from "./components/Clase5/PostList"
import ConsumiAPI from "./components/Clase5/ConsumoAPI"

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
        <ConsumiAPI />
        <Footer />
      </BrowserRouter>
    </>
  )

  /* return (
    <Layout>
      <h1>Educación IT</h1>
      <h3>Curso de React.JS Developer</h3>
      <GarantiaDeAprendizaje />
    </Layout>
  ) */

  /* return (
    <PostList />
  ) */
}

export default App
