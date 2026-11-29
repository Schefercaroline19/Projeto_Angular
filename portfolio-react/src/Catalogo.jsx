import { useEffect, useState } from 'react';
import API from './api.js';

function Catalogo() {
  const [tecnologias, setTecnologias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  async function buscarTecnologias() {
    try {
      const resposta = await fetch(API + '/api/tecnologias');
      const dados = await resposta.json();
      if (!resposta.ok) {
        throw new Error(dados.erro || 'Erro ao carregar tecnologias');
      }
      setTecnologias(dados);
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    buscarTecnologias();
  }, []);

  return (
    <section className="catalogo">
      <h2>Catálogo de tecnologias</h2>
      
      {/* Estado de Carregamento */}
      {carregando && <p>A carregar tecnologias...</p>}

      {/* Estado de Erro */}
      {erro && <p className="erro">{erro}</p>}

      {/* Lista Vazia que Fala (só aparece se já terminou de carregar, não tem erro e está vazia) */}
      {!carregando && !erro && tecnologias.length === 0 && (
        <p>Ainda não existem tecnologias cadastradas.</p>
      )}

      {/* Listagem normal */}
      {!carregando && !erro && tecnologias.length > 0 && (
        <ul>
          {tecnologias.map((t) => (
            <li key={t.id}>
              {t.nome} - {t.categoria}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Catalogo;