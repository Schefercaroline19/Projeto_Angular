import { useCallback, useEffect, useState } from 'react';
import API from './api.js';

const URL_RESERVA = `${import.meta.env.BASE_URL}projetos-reserva.json`;

function Catalogo() {
  const [tecnologias, setTecnologias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [usandoReserva, setUsandoReserva] = useState(false);

  const buscarTecnologias = useCallback(async () => {
    setCarregando(true);
    setErro('');
    setUsandoReserva(false);
    try {
      const resposta = await fetch(API + '/api/tecnologias');
      if (!resposta.ok) throw new Error('A API respondeu com status ' + resposta.status);
      const dados = await resposta.json();
      if (!Array.isArray(dados)) throw new Error('A resposta da API não tem o formato esperado.');
      setTecnologias(dados);
    } catch (falha) {
      try {
        const respostaReserva = await fetch(URL_RESERVA);
        if (!respostaReserva.ok) throw new Error('Não foi possível acessar a cópia de reserva.');
        const reserva = await respostaReserva.json();
        if (!Array.isArray(reserva.tecnologias)) throw new Error('A cópia de reserva está em formato inválido.');
        setTecnologias(reserva.tecnologias);
        setUsandoReserva(true);
      } catch (erroReserva) {
        setErro('Não foi possível carregar o catálogo. A API e a cópia de reserva estão indisponíveis.');
        setTecnologias([]);
      }
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    buscarTecnologias();
  }, [buscarTecnologias]);

  return (
    <section className="catalogo">
      <h2>Catálogo de tecnologias</h2>
      {carregando && <p role="status">Carregando tecnologias...</p>}
      {usandoReserva && (
        <p className="aviso" role="status">
          Catálogo exibido a partir de uma cópia de reserva. A API está temporariamente indisponível; estas informações podem não ser as mais recentes.
        </p>
      )}
      {erro && (
        <div role="alert">
          <p className="erro">{erro}</p>
          <button type="button" onClick={buscarTecnologias}>Tentar novamente</button>
        </div>
      )}
      {!carregando && !erro && tecnologias.length === 0 && <p>Ainda não existem tecnologias cadastradas.</p>}
      {!erro && tecnologias.length > 0 && (
        <ul>
          {tecnologias.map((tecnologia) => (
            <li key={tecnologia.id}>
              <strong>{tecnologia.nome}</strong> — {tecnologia.categoria}
              {tecnologia.descricao && <p>{tecnologia.descricao}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Catalogo;
