import { useState, useEffect } from 'react';
import API from './api.js';

// Catalogo: busca as tecnologias da API e mostra na tela.
function Catalogo() {
  const [tecnologias, setTecnologias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [copiaReserva, setCopiaReserva] = useState(false);

  // Pede a lista de tecnologias para a API.
  async function buscarTecnologias() {
    try {
      const resposta = await fetch(API + '/api/tecnologias', {
        signal: AbortSignal.timeout(5000)
      });

      if (!resposta.ok) {
        throw new Error('a API respondeu ' + resposta.status);
      }

      const dados = await resposta.json();
      setTecnologias(dados);
      setCopiaReserva(false);

    } catch (falha) {

      // Se a API nao responder, busca a copia de reserva.
      try {
        const respostaReserva = await fetch(
          import.meta.env.BASE_URL + 'tecnologias.json'
        );

        if (!respostaReserva.ok) {
          throw new Error('Não foi possível carregar a cópia.');
        }

        const dadosReserva = await respostaReserva.json();
        setTecnologias(dadosReserva);
        setCopiaReserva(true);

      } catch (falhaReserva) {
        setErro('Não deu para carregar as tecnologias nem a cópia de reserva.');
      }

    } finally {
      setCarregando(false);
    }
  }

  // O efeito roda quando o componente e carregado.
  useEffect(() => {
    buscarTecnologias();
  }, []);

  return (
    <section className="catalogo">
      <h2>Catálogo de tecnologias</h2>

      {carregando && <p>Carregando tecnologias...</p>}

      {erro && <p className="erro">{erro}</p>}

      {copiaReserva && (
        <p className="aviso-reserva">
          A API está indisponível. As tecnologias exibidas são
          de uma cópia de reserva e podem estar desatualizadas.
        </p>
      )}

      {!carregando && !erro && tecnologias.length === 0 && (
        <p>Nenhuma tecnologia cadastrada.</p>
      )}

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