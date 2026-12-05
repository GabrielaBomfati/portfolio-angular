import CardProjeto from './CardProjeto';
import { useState, useEffect } from 'react';
import API from './api.js';
import Contato from './Contato';
import Catalogo from './Catalogo';

// Inicio: a tela publica do Portfolio. Mora no endereco "/"
function Inicio() {
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [copiaReserva, setCopiaReserva] = useState(false);

  // Pede a lista de projetos para a API.
  async function buscarProjetos() {
    try {
      const resposta = await fetch(API + '/api/projetos', {
        signal: AbortSignal.timeout(5000)
      });

      if (!resposta.ok) {
        throw new Error('a API respondeu ' + resposta.status);
      }

      const dados = await resposta.json();
      setProjetos(dados);
      setCopiaReserva(false);

    } catch (falha) {

      // Se a API nao responder, busca a copia de reserva.
      try {
        const respostaReserva = await fetch(
          import.meta.env.BASE_URL + 'projetos.json'
        );

        if (!respostaReserva.ok) {
          throw new Error('Não foi possível carregar a cópia.');
        }

        const dadosReserva = await respostaReserva.json();
        setProjetos(dadosReserva);
        setCopiaReserva(true);

      } catch (falhaReserva) {
        setErro(
          'Não deu para carregar os projetos nem a cópia de reserva: '
          + falhaReserva.message
        );
      }

    } finally {
      setCarregando(false);
    }
  }

  // O efeito roda depois que a tela foi desenhada.
  useEffect(() => {
    buscarProjetos();
  }, []);

  return (
    <>
      <h2>Projetos</h2>

      {carregando && <p>Carregando projetos...</p>}

      {erro && <p className="erro">{erro}</p>}

      {copiaReserva && (
        <p className="aviso-reserva">
          A API está indisponível. Os projetos exibidos são de
          uma cópia de reserva e podem estar desatualizados.
        </p>
      )}

      {!carregando && !erro && projetos.length === 0 && (
        <p>Nenhum projeto cadastrado.</p>
      )}

      <div className="cards">
        {projetos.map((p) => (
          <CardProjeto
            key={p.id}
            nome={p.nome}
            descricao={p.descricao}
            tecnologias={p.tecnologias}
            link_github={p.link_github}
            ano={p.ano}
          />
        ))}
      </div>

      <Catalogo />
      <Contato />
    </>
  );
}

export default Inicio;