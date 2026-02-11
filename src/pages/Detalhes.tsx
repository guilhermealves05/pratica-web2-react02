import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function Detalhes() {
  const { id } = useParams();
  const [veiculo, setVeiculo] = useState<any>(null);

  useEffect(() => {
    fetch(`http://localhost:3000/veiculos/${id}`)
      .then(res => res.json())
      .then(data => setVeiculo(data));
  }, [id]);

  if (!veiculo) return <div>Carregando...</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px', border: '1px solid #ccc' }}>
      <Link to="/">Voltar</Link>
      <h1>{veiculo.titulo}</h1>
      <img src={veiculo.imagem} alt={veiculo.titulo} style={{ maxWidth: '100%', borderRadius: '8px' }} />
      
      <div style={{ marginTop: '20px' }}>
        <p><strong>Preço:</strong> R$ {veiculo.preco}</p>
        <p><strong>Ano:</strong> {veiculo.ano}</p>
        <p><strong>KM:</strong> {veiculo.km} km</p>
        <p><strong>Descrição:</strong> {veiculo.descricao}</p>
        <div style={{ background: '#f0f0f0', padding: '10px', marginTop: '10px' }}>
          <strong>📞 Contato do Vendedor:</strong> {veiculo.contato}
        </div>
      </div>
    </div>
  );
}