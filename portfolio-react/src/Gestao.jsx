import { useState } from 'react';
import API from './api.js';
import NovoProjeto from './NovoProjeto.jsx';


// Gestao: a area de quem cuida do Portfólio. Mora no endereco "/gestao".
function Gestao() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [token, setToken] = useState(localStorage.getItem('token') ??'');
    const [erro, setErro] = useState('');

// Estados adicionados para a Edição (PUT)
    const [editandoId, setEditandoId] = useState(null);
    const [nomeEdicao, setNomeEdicao] = useState('');
    const [descricaoEdicao, setDescricaoEdicao] = useState('');
    const [tecnologiasEdicao, setTecnologiasEdicao] = useState('');
    const [anoEdicao, setAnoEdicao] = useState('');
    const [linkEdicao, setLinkEdicao] = useState('');

// Função auxiliar para tratar token expirado/vencido (401)
    function verificarTokenExpirado(resposta) {
        if (resposta.status === 401) {
            localStorage.removeItem('token');
            setToken('');
            setErro('Sessão expirada. Faça login novamente.');
            return true;
        }
        return false;
    }

    // Função para buscar projetos da API
    async function carregarProjetos() {
        try {
            const resposta = await fetch(API + '/api/projetos');
            const dados = await resposta.json();
            if (resposta.ok) {
                setProjetos(dados);
            }
        } catch (e) {
            console.error('Erro ao carregar projetos', e);
        }
    }

    useEffect(() => {
        if (token) {
            carregarProjetos();
        }
    }, [token]);

    // entrar: manda email e senha para a API. Se conferem, ela devolve o token.
    async function entrar(e) {
        e.preventDefault();
        setErro('');
        try {
            const resposta = await fetch(API + '/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email, senha: senha }),
            });
            const dados = await resposta.json();
            if (!resposta.ok) {
                throw new Error(dados.erro);
            }
            localStorage.setItem('token', dados.token);
            setToken(dados.token);
        } catch (falha) {
            setErro('Não deu para entrar: ' + falha.message);
        }
    }

  // sair: joga o token fora, no navegador e no estado.
function sair() {
    localStorage.removeItem('token');
    setToken('');
}

// Função de Excluir (DELETE)
    async function excluir(id) {
        setErro('');
        try {
            const resposta = await fetch(API + '/api/projetos/' + id, {
                method: 'DELETE',
                headers: {
                    'Authorization': 'Bearer ' + token
                }
            });
            const dados = await resposta.json();
            if (!resposta.ok) {
                throw new Error(dados.erro);
            }
            // Atualiza a lista na tela sem precisar de F5
            setProjetos(projetos.filter(p => p.id !== id));
        } catch (falha) {
            setErro('Não deu para excluir: ' + falha.message);
        }
    }

// Função para preparar a edição de um projeto
    function iniciarEdicao(projeto) {
        setEditandoId(projeto.id);
        setNomeEdicao(projeto.nome || '');
        setDescricaoEdicao(projeto.descricao || '');
        setTecnologiasEdicao(projeto.tecnologias || '');
        setAnoEdicao(projeto.ano || '');
        setLinkEdicao(projeto.link_github || '');
    }

// Função de Salvar Edição (PUT)
    async function salvarEdicao(e) {
        e.preventDefault();
        setErro('');
        try {
            const resposta = await fetch(API + '/api/projetos/' + editandoId, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + token
                },
                body: JSON.stringify({
                    nome: nomeEdicao,
                    descricao: descricaoEdicao,
                    tecnologias: tecnologiasEdicao,
                    ano: Number(anoEdicao),
                    link_github: linkEdicao
                })
            });

            if (verificarTokenExpirado(resposta)) return;

            const dados = await resposta.json();
            if (!resposta.ok) {
                throw new Error(dados.erro);
            }

            // Limpa o modo de edição e recarrega os projetos
            setEditandoId(null);
            carregarProjetos();
        } catch (falha) {
            setErro('Não deu para atualizar: ' + falha.message);
        }
    }

    
// Sem token, mostra o formulário de login
if (!token) {
    return (
        <section className="gestao">
            <h2>Gestão</h2>
            <form onSubmit={entrar}>
                <label>
                    E-mail
                    <input name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </label>
                <label>
                    Senha
                    <input name="senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
                </label>
                <button type="submit">Entrar</button>
            </form>
            {erro && <p className="erro">{erro}</p>}
        </section>
    );
}

// Com token, mostra a área de gestão com formulário de novo projeto e listagem para exclusão
    return (
        <section className="gestao">
            <h2>Gestão</h2>
            <p>Você entrou. O token está guardado.</p>
            <button onClick={sair}>Sair</button>

            <NovoProjeto token={token} />

            {/* Seção de Edição caso o usuário clique em Editar */}
            {editandoId && (
                <div className="painel-edicao">
                    <h3>Editar Projeto #{editandoId}</h3>
                    <form onSubmit={salvarEdicao}>
                        <label>
                            Nome
                            <input type="text" value={nomeEdicao} onChange={(e) => setNomeEdicao(e.target.value)} required />
                        </label>
                        <label>
                            Descrição
                            <input type="text" value={descricaoEdicao} onChange={(e) => setDescricaoEdicao(e.target.value)} required />
                        </label>
                        <label>
                            Tecnologias
                            <input type="text" value={tecnologiasEdicao} onChange={(e) => setTecnologiasEdicao(e.target.value)} required />
                        </label>
                        <label>
                            Ano
                            <input type="number" value={anoEdicao} onChange={(e) => setAnoEdicao(e.target.value)} required />
                        </label>
                        <label>
                            Link GitHub
                            <input type="text" value={linkEdicao} onChange={(e) => setLinkEdicao(e.target.value)} required />
                        </label>
                        <button type="submit">Salvar Alterações</button>
                        <button type="button" onClick={() => setEditandoId(null)}>Cancelar</button>
                    </form>
                </div>
            )}

            <h3>Gerir Projetos</h3>
            {erro && <p className="erro">{erro}</p>}
            <ul>
                {projetos.map((projeto) => (
                    <li key={projeto.id}>
                        <span>{projeto.nome}</span>
                        <button onClick={() => iniciarEdicao(projeto)}>Editar</button>
                        <button onClick={() => excluir(projeto.id)}>Excluir</button>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Gestao;