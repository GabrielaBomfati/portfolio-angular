import { Link } from 'react-router-dom';

// NaoEncontrada: aparece quando nenhuma rota atende ao endereco.
function NaoEncontrada() {
  return (
    <section className="gestao">
      <h2>Página não encontrada</h2>

      <p>O endereço que você acessou não existe.</p>

      <Link to="/">Voltar para o Início</Link>
    </section>
  );
}

export default NaoEncontrada;