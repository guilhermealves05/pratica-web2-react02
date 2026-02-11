import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface Veiculo {
  id: string;
  titulo: string;
  preco: number;
  imagem: string;
}

export default function Home() {
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);

  useEffect(() => {
    fetch('http://localhost:3000/veiculos')
      .then(res => res.json())
      .then(data => setVeiculos(data));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Veículos à Venda</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {veiculos.map(v => (
          <div key={v.id} style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px' }}>
            <img src={v.imagem} alt={v.titulo} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
            <h3>{v.titulo}</h3>
            <p>R$ {v.preco}</p>
            <Link to={`/anuncio/${v.id}`}>
              <button>Ver Detalhes</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}