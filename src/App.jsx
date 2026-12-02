
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Funcionarios from "./pages/Funcionarios.jsx";
import CrearFuncionario from "./pages/CrearFuncionarios.jsx";
import EditarFuncionarios from "./pages/EditarFuncionario.jsx";

function App() {

  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Funcionarios/>}/>
          <Route path="/funcionarios/crear" element={<CrearFuncionario/>}/>
          <Route path="/funcionarios/editar/:id" element={<EditarFuncionarios/>}/>
        </Routes>
      </BrowserRouter>
  )
}

export default App
