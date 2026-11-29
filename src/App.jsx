
import { BrowserRouter, Routes, Route } from "react-router-dom";

import BarraNavegacao from "./components/BarraNavegacao";
import Rodape from "./components/Rodape";

import Home from "./pages/Home";
import Inscricao from "./pages/Inscricao";
import Inscricoes from "./pages/Inscricoes";

function App() {
  return (
    <BrowserRouter>
      <BarraNavegacao />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/inscricao" element={<Inscricao />} />

        <Route path="/inscricoes" element={<Inscricoes />} />
      </Routes>

      <Rodape />
    </BrowserRouter>
  );
}

export default App;
