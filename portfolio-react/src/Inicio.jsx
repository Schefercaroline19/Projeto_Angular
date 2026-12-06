import { useCallback, useEffect, useState } from 'react';
import API from './api.js';
import CardProjeto from './CardProjeto.jsx';
import Catalogo from './Catalogo.jsx';
import Contato from './Contato.jsx';

function Inicio() {
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const buscarProjetos = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      const resposta = await fetch(API + '/api/projetos');
      if (!resposta.ok) throw new Error('A API respondeu com status ' + resposta.status);
      const dados = await resposta.json();
      setProjetos(Array.isArray(dados) ? dados : []);
    } catch (falha) {
      setErro('Não foi possível carregar os projetos. A API pode estar desligada. O portfólio continua disponível; tente novamente quando a API estiver ativa.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    buscarProjetos();
  }, [buscarProjetos]);

  return (
    <>
      <section className="inicio">
        <h2>Bem-vindo ao meu portfólio</h2>
        <p>Este espaço reúne meus projetos, tecnologias e experiências em desenvolvimento web.</p>
      </section>

      <section className="projetos">
        <h2>Meus projetos</h2>
        {carregando && <p>Carregando projetos...</p>}
        {erro && (
          <div role="alert">
            <p className="erro">{erro}</p>
            <button type="button" onClick={buscarProjetos}>Tentar novamente</button>
          </div>
        )}
        {!carregando && !erro && projetos.length === 0 && <p>Ainda não há projetos publicados.</p>}
        {!erro && projetos.length > 0 && (
          <div className="lista-projetos">
            {projetos.map((projeto) => (
              <CardProjeto key={projeto.id ?? projeto.nome} {...projeto} />
            ))}
          </div>
        )}
      </section>
      <Catalogo />
      <Contato />
    </>
  );
}

export default Inicio;
