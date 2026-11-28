import CardProjeto from './CardProjeto';
import {useState, useEffect } from 'react';
import API from './api.js';
import Contato from './Contato';
import Catalogo from './Catalogo';

// Inicio: a tela publica do Portfolio. Mora no endereco "/"
function Inicio() {
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  // buscarProjetos: pede a lista para a API e guarda a resposta no estado.
async function buscarProjetos() {
  try {
    const resposta = await fetch(API + '/api/projetos');
    if (!resposta.ok){
      throw new Error('a API respondeu ' + resposta.status);
    }
    const dados = await resposta.json();
    setProjetos(dados);
} catch (falha) {
    setErro("Não deu para carregar os projetos: " + falha.message);
}
    setCarregando(false);
}

// O efeito roda depois que a tela foi desenhada. A lista vazia do fim diz:
useEffect(() => {
    buscarProjetos();
}, []);

  return (
    <>
        <h2>Projetos</h2>
        {carregando && <p>Carregando projetos...</p>}
        {erro && <p className='erro'>{erro}</p>}
        {!carregando && !erro && projetos.length === 0 && (
        <p>Nenhum projeto cadastrado.</p>)}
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