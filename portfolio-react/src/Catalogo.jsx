
import { useState, useEffect } from 'react';
import API from './api.js';

// Catalogo: busca as tecnologias da API e mostra na tela.
function Catalogo() {
  const [tecnologias, setTecnologias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  // buscarTecnologias: pede a lista para a API e guarda a resposta no estado.
  async function buscarTecnologias() {
    try {
      const resposta = await fetch(API + '/api/tecnologias');

      if (!resposta.ok) {
        throw new Error('a API respondeu ' + resposta.status);
      }

      const dados = await resposta.json();
      setTecnologias(dados);
    } catch (falha) {
      setErro('Não deu para carregar as tecnologias: ' + falha.message);
    }

    setCarregando(false);
  }

  // O efeito roda uma única vez quando o componente é carregado.
  useEffect(() => {
    buscarTecnologias();
  }, []);

  return (
    <section className="catalogo">
      <h2>Catálogo de tecnologias</h2>

      {carregando && <p>Carregando tecnologias...</p>}
      {erro && <p className="erro">{erro}</p>}

      <ul>
        {tecnologias.map((t) => (
          <li key={t.id}>
            <strong>{t.nome}</strong> - {t.categoria}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Catalogo;
