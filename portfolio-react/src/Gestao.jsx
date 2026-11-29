import { useState } from 'react';
import API from './api.js';
import NovoProjeto from './NovoProjeto.jsx';


// Gestao: a area de quem cuida do Portfólio. Mora no endereco "/gestao".
function Gestao() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [token, setToken] = useState(localStorage.getItem('token') ??'');
    const [erro, setErro] = useState('');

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

            <h3>Gerir Projetos</h3>
            {erro && <p className="erro">{erro}</p>}
            <ul>
                {projetos.map((projeto) => (
                    <li key={projeto.id}>
                        <span>{projeto.nome}</span>
                        <button onClick={() => excluir(projeto.id)}>Excluir</button>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Gestao;