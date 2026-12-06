import { useCallback, useEffect, useState } from 'react';
import API from './api.js';
import CardProjeto from './CardProjeto.jsx';
import Catalogo from './Catalogo.jsx';
import Contato from './Contato.jsx';

const URL_RESERVA = `${import.meta.env.BASE_URL}projetos-reserva.json`;

function Inicio() {
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [usandoReserva, setUsandoReserva] = useState(false);

  const buscarProjetos = useCallback(async () => {
    setCarregando(true);
    setErro('');
    setUsandoReserva(false);
    try {
      const resposta = await fetch(API + '/api/projetos');
      if (!resposta.ok) throw new Error('A API respondeu com status ' + resposta.status);
      const dados = await resposta.json();
      if (!Array.isArray(dados)) throw new Error('A resposta da API não tem o formato esperado.');
      setProjetos(dados);
    } catch (falha) {
      try {
        const respostaReserva = await fetch(URL_RESERVA);
        if (!respostaReserva.ok) throw new Error('Não foi possível acessar a cópia de reserva.');
        const reserva = await respostaReserva.json();
        if (!Array.isArray(reserva.projetos)) throw new Error('A cópia de reserva está em formato inválido.');
        setProjetos(reserva.projetos);
        setUsandoReserva(true);
      } catch (erroReserva) {
        setErro('A API está indisponível e não foi possível carregar a cópia de reserva. Tente novamente mais tarde.');
        setProjetos([]);
      }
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
        <h2>Olá, me chamo Caroline Monteiro Schefer!</h2>
        <p>Técnico em Informática | IFPR CRPG</p>
        <p>Este espaço reúne meus projetos, tecnologias e experiências em desenvolvimento web.</p>
      </section>

      <section className="projetos">
        <h2>Meus projetos</h2>
        {carregando && <p role="status">Carregando projetos...</p>}
        {usandoReserva && (
          <p className="aviso" role="status">
            Estamos exibindo uma cópia de reserva dos projetos. A API está temporariamente indisponível; os dados podem não refletir as alterações mais recentes.
          </p>
        )}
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
