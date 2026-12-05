import { useState } from 'react';
import API from './api.js';
import NovoProjeto from './NovoProjeto';
import ListaGestao from './ListaGestao';

// Gestao: a area de quem cuida do Portfolio.
function Gestao() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [token, setToken] = useState(localStorage.getItem('token') ?? '');
  const [erro, setErro] = useState('');
  const [atualizacao, setAtualizacao] = useState(0);
  const [projetoEditando, setProjetoEditando] = useState(null);

  // Login.
async function entrar(e) {
  e.preventDefault();
  setErro('');

  try {
    const resposta = await fetch(API + '/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        senha: senha,
      }),
      signal: AbortSignal.timeout(5000)
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dados.erro);
    }

    localStorage.setItem('token', dados.token);
    setToken(dados.token);
    setSenha('');

  } catch (falha) {
    if (
      falha instanceof TypeError ||
      falha.name === 'TimeoutError' ||
      falha.name === 'AbortError' ||
      falha.name === 'SyntaxError'
    ) {
      setErro('Não foi possível conectar à API. Verifique se o servidor está funcionando e tente novamente.');
    } else {
      setErro('Não foi possível entrar: ' + falha.message);
    }
  }
}

  // Sair da gestao.
  function sair() {
    localStorage.removeItem('token');
    setToken('');
    setProjetoEditando(null);
    setSenha('');
    setErro('');
  }

  // Executada quando a API responde 401.
  function sessaoExpirada() {
    sair();
    setErro('Sua sessão expirou ou é inválida. Faça login novamente.');
  }

  // Selecionar um projeto para editar.
  function editar(projeto) {
    setProjetoEditando(projeto);
  }

  // Cancelar a edicao.
  function cancelarEdicao() {
    setProjetoEditando(null);
  }

  // Atualizar a lista depois de cadastrar ou editar.
  function aoSalvar() {
    setProjetoEditando(null);
    setAtualizacao((anterior) => anterior + 1);
  }

  // Sem token, mostra o formulario de login.
  if (!token) {
    return (
      <section className="gestao">
        <h2>Gestão</h2>

        <form onSubmit={entrar}>
          <label>
            E-mail
            <input
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            Senha
            <input
              name="senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
          </label>

          <button type="submit">Entrar</button>
        </form>

        {erro && <p className="erro">{erro}</p>}
      </section>
    );
  }

  // Com token, mostra a area de gestao.
  return (
    <section className="gestao">
      <h2>Gestão</h2>

      <p>Você entrou. O token está guardado.</p>

      <NovoProjeto
        token={token}
        projetoEditando={projetoEditando}
        aoCadastrar={aoSalvar}
        aoCancelar={cancelarEdicao}
        aoExpirar={sessaoExpirada}
      />

      <ListaGestao
        token={token}
        atualizacao={atualizacao}
        aoEditar={editar}
        aoExpirar={sessaoExpirada}
      />

      <button onClick={sair}>Sair</button>
    </section>
  );
}

export default Gestao;