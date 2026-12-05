import { useState, useEffect } from 'react';
import API from './api.js';

// ListaGestao: lista, edita e exclui projetos com autenticacao.
function ListaGestao({ token, atualizacao, aoEditar, aoExpirar }) {
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');

// Buscar todos os projetos na API.
async function buscarProjetos() {
  setCarregando(true);
  setErro('');

  try {
    const resposta = await fetch(API + '/api/projetos/todos', {
      headers: {
        'Authorization': 'Bearer ' + token,
      },
      signal: AbortSignal.timeout(5000)
    });

    if (resposta.status === 401) {
      aoExpirar();
      return;
    }

    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dados.erro);
    }

    setProjetos(dados);

  } catch (falha) {
    if (
      falha instanceof TypeError ||
      falha.name === 'TimeoutError' ||
      falha.name === 'AbortError' ||
      falha.name === 'SyntaxError'
    ) {
      setErro('Não foi possível carregar os projetos. Verifique se a API está funcionando.');
    } else {
      setErro('Não deu para carregar os projetos: ' + falha.message);
    }
  } finally {
    setCarregando(false);
  }
}

  useEffect(() => {
    buscarProjetos();
  }, [token, atualizacao]);

  // Excluir um projeto utilizando o token.
  async function excluir(id) {
    setErro('');
    setAviso('');

    try {
     const resposta = await fetch(API + '/api/projetos/' + id, {
  method: 'DELETE',
  headers: {
    'Authorization': 'Bearer ' + token,
  },
  signal: AbortSignal.timeout(5000)
});

      // Se o token estiver vencido ou invalido, volta ao login.
      if (resposta.status === 401) {
        aoExpirar();
        return;
      }

      if (!resposta.ok) {
        const dados = await resposta.json();
        throw new Error(dados.erro);
      }

      // Retira o projeto da lista sem recarregar a pagina.
      setProjetos((anteriores) =>
        anteriores.filter((p) => p.id !== id)
      );

      setAviso('Projeto excluído com sucesso.');

   } catch (falha) {
  if (
    falha instanceof TypeError ||
    falha.name === 'TimeoutError' ||
    falha.name === 'AbortError' ||
    falha.name === 'SyntaxError'
  ) {
    setErro('Não foi possível excluir o projeto. Verifique se a API está funcionando.');
  } else {
    setErro('Não deu para excluir: ' + falha.message);
  }
}
  }
  return (
    <section className="lista-gestao">
      <h3>Projetos cadastrados</h3>

      {carregando && <p>Carregando projetos...</p>}
      {erro && <p className="erro">{erro}</p>}
      {aviso && <p className="aviso">{aviso}</p>}

      {!carregando && !erro && projetos.length === 0 && (
        <p>Nenhum projeto cadastrado.</p>
      )}

      <div className="cards">
        {projetos.map((p) => (
          <article className="card" key={p.id}>
            <h3>{p.nome}</h3>

            <p className="meta">
              {p.tecnologias} · {p.ano}
            </p>

            <p>{p.descricao}</p>

            <button
              type="button"
              onClick={() => aoEditar(p)}
            >
              Editar
            </button>

            <button
              type="button"
              onClick={() => excluir(p.id)}
            >
              Excluir
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ListaGestao;