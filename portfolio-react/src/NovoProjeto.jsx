import { useState, useEffect } from 'react';
import API from './api.js';

// NovoProjeto: formulario de cadastro e edicao de projetos.
function NovoProjeto({
  token,
  projetoEditando,
  aoCadastrar,
  aoCancelar,
  aoExpirar
}) {
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [tecnologias, setTecnologias] = useState('');
  const [ano, setAno] = useState('');
  const [linkGithub, setLinkGithub] = useState('');
  const [aviso, setAviso] = useState('');
  const [erro, setErro] = useState('');

  // Preenche o formulario quando um projeto e selecionado.
  useEffect(() => {
    if (projetoEditando) {
      setNome(projetoEditando.nome ?? '');
      setDescricao(projetoEditando.descricao ?? '');
      setTecnologias(projetoEditando.tecnologias ?? '');
      setAno(projetoEditando.ano ?? '');
      setLinkGithub(projetoEditando.link_github ?? '');
      setAviso('');
      setErro('');
    } else {
      limparCampos();
    }
  }, [projetoEditando]);

  // Limpa os campos do formulario.
  function limparCampos() {
    setNome('');
    setDescricao('');
    setTecnologias('');
    setAno('');
    setLinkGithub('');
  }

  // Salva um novo projeto ou atualiza um existente.
  async function salvar(e) {
    e.preventDefault();
    setAviso('');
    setErro('');

    try {
      const endereco = projetoEditando
        ? API + '/api/projetos/' + projetoEditando.id
        : API + '/api/projetos';

      const metodo = projetoEditando ? 'PUT' : 'POST';

      const resposta = await fetch(endereco, {
        method: metodo,
        signal: AbortSignal.timeout(5000),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token,
        },
        body: JSON.stringify({
          nome: nome,
          descricao: descricao,
          tecnologias: tecnologias,
          ano: Number(ano),
          link_github: linkGithub,
          ...(projetoEditando?.status != null
            ? { status: projetoEditando.status }
            : {}),
        }),
       });
    
      // Se o token estiver vencido ou invalido, volta ao login.
      if (resposta.status === 401) {
        aoExpirar();
        return;
      }

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro);
      }

      if (projetoEditando) {
        setAviso('Projeto atualizado com sucesso.');
      } else {
        setAviso('Projeto ' + dados.id + ' cadastrado.');
      }

      limparCampos();
      aoCadastrar();

    } catch (falha) {
  if (
    falha instanceof TypeError ||
    falha.name === 'TimeoutError' ||
    falha.name === 'AbortError' ||
    falha.name === 'SyntaxError'
  ) {
    setErro('Não foi possível salvar o projeto. Verifique se a API está funcionando.');
  } else {
    setErro('Não deu para salvar: ' + falha.message);
  }
}
  }

  // Cancela a edicao e volta ao formulario de cadastro.
  function cancelar() {
    limparCampos();
    setAviso('');
    setErro('');
    aoCancelar();
  }

  return (
    <form onSubmit={salvar}>
      <h3>
        {projetoEditando ? 'Editar projeto' : 'Novo projeto'}
      </h3>

      <label>
        Nome
        <input
          name="nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
      </label>

      <label>
        Descrição
        <textarea
          name="descricao"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
      </label>

      <label>
        Tecnologias
        <input
          name="tecnologias"
          value={tecnologias}
          onChange={(e) => setTecnologias(e.target.value)}
        />
      </label>

      <label>
        Ano
        <input
          name="ano"
          type="number"
          value={ano}
          onChange={(e) => setAno(e.target.value)}
          required
        />
      </label>

      <label>
        Link do GitHub
        <input
          name="link_github"
          type="url"
          value={linkGithub}
          onChange={(e) => setLinkGithub(e.target.value)}
        />
      </label>

      <button type="submit">
        {projetoEditando ? 'Salvar alterações' : 'Salvar'}
      </button>

      {projetoEditando && (
        <button type="button" onClick={cancelar}>
          Cancelar edição
        </button>
      )}

      {aviso && <p className="aviso">{aviso}</p>}
      {erro && <p className="erro">{erro}</p>}
    </form>
  );
}

export default NovoProjeto;