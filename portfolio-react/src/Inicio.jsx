import { useEffect, useState } from 'react';
import API from './api.js';
import CardProjeto from './CardProjeto.jsx';
import Catalogo from './Catalogo.jsx';
import Contato from './Contato.jsx';


function Inicio() {
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

// buscarProjetos: pede a lista para a API e guarda a resposta no estado.
async function buscarProjetos() {
  try {
    const resposta = await fetch(API + '/api/projetos');
    if (!resposta.ok) {
      throw new Error('a API respondeu ' + resposta.status);
    }
    const dados = await resposta.json();
    setProjetos(dados);
  } catch (falha) {
    setErro('Não deu para carregar os projetos: ' + falha.message);
  }
  setCarregando(false);
}

// O efeito roda depois que a tela foi desenhada. A lista vazia do fim diz: 
useEffect(() => {
  buscarProjetos();
}, []);

  return (
    <>
    
    </>
  );
}

export default Inicio;