import{Route, Routes} from 'react-router-dom';
import Cabecalho from './Cabecalho';
import Rodape from './Rodape';
import Gestao from './Gestao';
import Inicio from './Inicio';
import NaoEncontrada from "./NaoEncontrada";

// App: o componente raiz. Ele monta a pagina com os outros componentes.
function App() {
  return (
    <>
      <Cabecalho />
      <main>
       <Routes>
        <Route path="/" element={<Inicio />} />
         <Route path="/gestao" element={<Gestao />} />
         <Route path="*" element={<NaoEncontrada />} />
       </Routes>
      </main>
      <Rodape />
    </>
  );
}

export default App;