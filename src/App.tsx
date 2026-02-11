import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Cadastro from './pages/Cadastro';
import Detalhes from './pages/Detalhes';
import './App.css'; 

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
        <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
        <Link to="/cadastro">Cadastrar Veículo</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/anuncio/:id" element={<Detalhes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App; 