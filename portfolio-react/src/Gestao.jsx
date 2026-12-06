import { useCallback, useEffect, useState } from 'react';
import API from './api.js';
import NovoProjeto from './NovoProjeto.jsx';

function Gestao() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [token, setToken] = useState(() => localStorage.getItem('token') ?? '');
  const [projetos, setProjetos] = useState([]);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [nomeEdicao, setNomeEdicao] = useState('');
  const [descricaoEdicao, setDescricaoEdicao] = useState('');
  const [tecnologiasEdicao, setTecnologiasEdicao] = useState('');
  const [anoEdicao, setAnoEdicao] = useState('');
  const [linkEdicao, setLinkEdicao] = useState('');

  const sair = useCallback(() => {
    localStorage.removeItem('token');
    setToken('');
    setProjetos([]);
    setErro('');
  }, []);

  const carregarProjetos = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      const resposta = await fetch(API + '/api/projetos?todos=1', {
        headers: { Authorization: 'Bearer ' + token },
      });
      if (resposta.status === 401) {
        sair();
        setErro('Sessão expirada. Entre novamente.');
        return;
      }
      const dados = await resposta.json();
      if (!resposta.ok) throw new Error(dados.erro || 'Não foi possível carregar os projetos.');
      setProjetos(Array.isArray(dados) ? dados : []);
    } catch (falha) {
      setErro('A área de gestão precisa conversar com a API para listar e alterar os dados. Como o servidor está fora do ar, nenhuma alteração foi enviada. Inicie a API no Codespace e tente novamente. A cópia de reserva é somente para consulta e não permite editar projetos.');
    } finally {
      setCarregando(false);
    }
  }, [token, sair]);

  useEffect(() => {
    if (token) carregarProjetos();
  }, [token, carregarProjetos]);

  async function entrar(e) {
    e.preventDefault();
    setErro('');
    try {
      const resposta = await fetch(API + '/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha }),
      });
      const dados = await resposta.json();
      if (!resposta.ok) throw new Error(dados.erro || 'Confira seu e-mail e sua senha.');
      localStorage.setItem('token', dados.token);
      setToken(dados.token);
      setSenha('');
    } catch (falha) {
      setErro('Não consegui conversar com o servidor de gestão. Confira se o Codespace está ligado e se a API está rodando na porta 3000. A cópia de reserva mantém o portfólio visível, mas não permite entrar nem salvar alterações.');
    }
  }

  function iniciarEdicao(projeto) {
    setEditandoId(projeto.id);
    setNomeEdicao(projeto.nome || '');
    setDescricaoEdicao(projeto.descricao || '');
    setTecnologiasEdicao(projeto.tecnologias || '');
    setAnoEdicao(projeto.ano || '');
    setLinkEdicao(projeto.link_github || '');
  }

  async function salvarEdicao(e) {
    e.preventDefault();
    setErro('');
    try {
      const resposta = await fetch(API + '/api/projetos/' + editandoId, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify({
          nome: nomeEdicao,
          descricao: descricaoEdicao,
          tecnologias: tecnologiasEdicao,
          ano: Number(anoEdicao),
          link_github: linkEdicao,
        }),
      });
      if (resposta.status === 401) {
        sair();
        setErro('Sessão expirada. Entre novamente.');
        return;
      }
      const dados = await resposta.json();
      if (!resposta.ok) throw new Error(dados.erro || 'Não foi possível atualizar o projeto.');
      setEditandoId(null);
      await carregarProjetos();
    } catch (falha) {
      setErro('Não foi possível atualizar: ' + (falha.message || 'verifique a API.'));
    }
  }

  async function excluir(id) {
    if (!window.confirm('Tem certeza de que deseja excluir este projeto?')) return;
    setErro('');
    try {
      const resposta = await fetch(API + '/api/projetos/' + id, {
        method: 'DELETE',
        headers: { Authorization: 'Bearer ' + token },
      });
      if (resposta.status === 401) {
        sair();
        setErro('Sessão expirada. Entre novamente.');
        return;
      }
      const dados = resposta.status === 204 ? {} : await resposta.json();
      if (!resposta.ok) throw new Error(dados.erro || 'Não foi possível excluir o projeto.');
      setProjetos((atuais) => atuais.filter((projeto) => projeto.id !== id));
    } catch (falha) {
      setErro('Não foi possível excluir: ' + (falha.message || 'verifique a API.'));
    }
  }

  if (!token) {
    return (
      <section className="gestao">
        <h2>Gestão do portfólio</h2>
        <p>Entre com seu e-mail e sua senha para administrar os projetos.</p>
        <form onSubmit={entrar}>
          <label>E-mail<input name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <label>Senha<input name="senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required /></label>
          <button type="submit">Entrar</button>
        </form>
        {erro && <p className="erro" role="alert">{erro}</p>}
      </section>
    );
  }

  return (
    <section className="gestao">
      <h2>Gestão do portfólio</h2>
      <p>Você entrou. Aqui pode cadastrar, editar e excluir projetos.</p>
      <button type="button" onClick={sair}>Sair</button>
      <NovoProjeto token={token} />
      <h3>Projetos cadastrados</h3>
      {carregando && <p>Carregando projetos...</p>}
      {erro && <p className="erro" role="alert">{erro}</p>}
      {!carregando && projetos.length === 0 && !erro && <p>Nenhum projeto cadastrado.</p>}
      <ul>
        {projetos.map((projeto) => (
          <li key={projeto.id}>
            <span>{projeto.nome}</span>
            <button type="button" onClick={() => iniciarEdicao(projeto)}>Editar</button>
            <button type="button" onClick={() => excluir(projeto.id)}>Excluir</button>
          </li>
        ))}
      </ul>
      {editandoId !== null && (
        <div className="painel-edicao">
          <h3>Editar projeto #{editandoId}</h3>
          <form onSubmit={salvarEdicao}>
            <label>Nome<input value={nomeEdicao} onChange={(e) => setNomeEdicao(e.target.value)} required /></label>
            <label>Descrição<textarea value={descricaoEdicao} onChange={(e) => setDescricaoEdicao(e.target.value)} /></label>
            <label>Tecnologias<input value={tecnologiasEdicao} onChange={(e) => setTecnologiasEdicao(e.target.value)} /></label>
            <label>Ano<input type="number" value={anoEdicao} onChange={(e) => setAnoEdicao(e.target.value)} required /></label>
            <label>Link GitHub<input type="url" value={linkEdicao} onChange={(e) => setLinkEdicao(e.target.value)} /></label>
            <button type="submit">Salvar alterações</button>
            <button type="button" onClick={() => setEditandoId(null)}>Cancelar</button>
          </form>
        </div>
      )}
    </section>
  );
}

export default Gestao;
