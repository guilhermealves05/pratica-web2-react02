import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Cadastro() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    titulo: '',
    descricao: '',
    preco: 0,
    ano: 2024,
    km: 0,
    imagem: '',
    contato: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    await fetch('http://localhost:3000/veiculos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    alert('Veículo cadastrado!');
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h2>Novo Anúncio</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input name="titulo" placeholder="Título" onChange={handleChange} required />
        <input name="descricao" placeholder="Descrição" onChange={handleChange} required />
        <input name="preco" type="number" placeholder="Preço" onChange={handleChange} required />
        <input name="ano" type="number" placeholder="Ano" onChange={handleChange} required />
        <input name="km" type="number" placeholder="Quilometragem" onChange={handleChange} required />
        <input name="imagem" placeholder="URL da Imagem (http...)" onChange={handleChange} required />
        <input name="contato" placeholder="Telefone/Zap" onChange={handleChange} required />
        <button type="submit" style={{ padding: '10px', background: 'blue', color: 'white' }}>Salvar</button>
      </form>
    </div>
  );
}