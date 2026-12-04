## API em Node (Aula 21)

Uma segunda versao da API, em JavaScript, na pasta `api-node/`.
O contrato de GET/api/projetos e o mesmo do api/projetos.php`.

Como rodar:
cd api-node
npm install
node server.js

A API sobe em http://localhost:3000. Teste com:
    
    curl -i http://localhost:3000/api/projetos

### Aula 22: a API do banco

Antes de subir a API, o MariaDB precisa estar de pe:

    sudo service mariadb start
    cd api-node
    node server.js

Rotas que leem do `dwii_db`:

    curl -i http://localhost:3000/api/projetos
    curl -i http://localhost:3000/api/projetos/5
    curl -i http://localhost:3000/api/tecnologias

### Aula 23: a API cria, altera e apaga

A API em uso e a de `api-node/`. Os arquivos `api/*.php` e `conexao.php` ficam no repositorio como historico do 2o trimestre.

    curl -i -X POST http://localhost:3000/api/projetos -H "Content-Type: application/json" -d '{"nome":"Projeto de teste","ano":2026}'
    curl -i -X PUT http://localhost:3000/api/projetos/7 -H "Content-Type: application/json" -d '{"nome":"Projeto de teste (editado)","ano":2026}'
    curl -i -X DELETE http://localhost:3000/api/projetos/7

### Aula 24: a tranca

Quem escreve precisa de um token. Antes do primeiro uso, crie a tabela e o dono:

    sudo mariadb dwii_db < sql/usuarios.sql
    cd api-node
    npm install
    node criar-usuario.js dono@portfolio.dev <senha>

Login e escrita com o token:

    curl -i -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{"email":"dono@portfolio.dev","senha":"portfolio2026"}'
    curl -i -X POST http://localhost:3000/api/projetos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome":"Projeto com tranca","ano":2026}'
    curl -i -X PUT http://localhost:3000/api/projetos/8 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome":"Projeto com tranca (editado)","ano":2026}'


### Aula 25: o Portfolio em React

O front novo nasce em `portfolio-react/` (Vite + React), ao lado do Angular. Para rodar:

    cd portfolio-react
    npm install
    npm run dev

A tela abre na porta 5173. Por enquanto os projetos sao fixos no `src/App.jsx`; a Aula 27 os traz da API.

### Aula 26: estado, lista e formulario

Os projetos sairam do `App.jsx` e moram em `src/projetos.js`. A tela os desenha com 'map'.

O formulario de contato (`src/Contato.jsx`) guarda o que a pessoa digita no estado, com 'useState'.
Ele ainda nao envia nada: avisa e limpa os campos. O envio de verdade chega com a API.


### Aula 27: os projetos vem da API

O front busca os projetos e o catalogo na API em Node, com 'fetch' dentro de um 'useEffect'.
O endereco da API fica em `src/api.js`. O arquivo `src/projetos.js` saiu: os dados moram no banco.

Para a tela mostrar os dados, a API precisa estar de pe, com a porta 3000 em Public:

    sudo service mariadb start
    cd api-node
    node server.js


### Aula 28: rotas, login e cadastro

O front tem dois enderecos: `/` (o Portfolio) e `/gestao` (a area de gestao). Quem troca a tela e o React Router.
Na gestao, o login pede o token para a API (`POST /api/login`), guarda no navegador e manda no cabecalho
`Authorization` quando cadastra um projeto (`POST /api/projetos`).

Para entrar, o usuario precisa existir no banco (Aula 24):

    cd api-node
    node criar-usuario.js email senha


| Tela                  | Pedido à API             | Precisa de token|
| :---                  | :---                      | :---           |
| Início / Catálogo     | `GET /api/projetos`       | Não            |
| Gestão (Login)        | `POST /api/login`         | Não            |
| Gestão (Novo Projeto) | `POST /api/projetos`      | Sim            |
| Gestão (Excluir)      | `DELETE /api/projetos/:id`| Sim            |


### O que este front ainda não faz
1. **Validação avançada de formulários no lado cliente:** O front-end confia inteiramente nas mensagens de erro devolvidas pela API em caso de campos inválidos, sem fazer pré-validações complexas no browser.
2. **Persistência de sessão avançada com refresh token:** A aplicação utiliza apenas o token JWT armazenado no `localStorage` e não implementa o fluxo automático de renovação de token (`refresh token`) quando este expira.


### Segurança e Gestão de Dados
Esconder a tela de gestão no front-end serve apenas para melhorar a experiência do utilizador, mas não protege os dados por si só, pois qualquer utilizador pode inspecionar o código no navegador. A verdadeira segurança e proteção dos dados é garantida pela API no back-end, que valida obrigatoriamente o token JWT antes de autorizar qualquer operação de escrita, edição ou exclusão na base de dados.


### Aula 29: o Portfolio publicado

Site: https://Schefercaroline19/bookish-parakeet-7vqxpxxvp6p9hpw6q.github.dev/"

O front publicado mora no GitHub Pages, que serve a pasta 'docs/' deste repositorio. A API e o banco continuam no Codespace: com o Codespace desligado, o site abre e avisa que nao conseguiu carregar os projetos.

Para publicar de novo depois de mudar o front:

    cd portfolio-react
    npm run publicar
    cd ..
    git add docs portfolio-react
    git commit -m "Publica o Portfolio"
    git push

Antes de mostrar o site para alguém: abrir o Codespace, subir o banco e a API, e por a porta 3000 em Public (ela volta para Private quando o Codespace reinicia).