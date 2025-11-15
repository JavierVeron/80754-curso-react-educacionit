import { BrowserRouter, Routes, Route, useRoutes } from "react-router-dom"
import Cursos from "./components/Clase4/Cursos"
import Empleos from "./components/Clase4/Empleos"
import CorporateTrainning from "./components/Clase4/CorporateTrainning"
import Footer from "./Footer"
import Header from "./Header"
import Curso from "./components/Clase4/Curso"

function App() {
  /* let routes = useRoutes([
    {
      path:"/",
      element:<Cursos />
    },
    {
      path:"/empleos",
      element:<Empleos />
    },
    {
      path:"/corporate",
      element:<CorporateTrainning />
    },
  ]);

  return routes; */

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
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
