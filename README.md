# Portfólio — Entrega B (Aula 29)

**Repositório público:** https://github.com/Schefercaroline19/Projeto_Angular  
**Site publicado:** https://schefercaroline19.github.io/Projeto_Angular/

## Publicação

O front-end publicado é a aplicação React em `portfolio-react/`. O GitHub Pages serve os arquivos gerados em `docs/`. O caminho-base do site é `/Projeto_Angular/`, configurado no `vite.config.js` e no `BrowserRouter`. O script `publicar` gera `docs/index.html` e `docs/404.html`.

Para gerar uma nova versão:

```bash
cd portfolio-react
npm ci
npm run publicar
cd ..
git add docs portfolio-react README.md
git commit -m "Aula 29: publica o Portfolio"
git push
```

## Comportamento com e sem a API

O arquivo `portfolio-react/public/projetos-reserva.json` contém uma cópia estática dos projetos e das tecnologias. Ele é incluído no build do Vite e publicado junto com o site.

| Tela / situação | Com a API disponível | Sem a API |
|---|---|---|
| Início | Busca os projetos em `GET /api/projetos`. | Mostra os projetos de `projetos-reserva.json` e avisa que os dados são uma cópia. |
| Catálogo | Busca tecnologias em `GET /api/tecnologias`. | Mostra as tecnologias da cópia de reserva e informa que ela pode não estar atualizada. |
| Gestão | Faz login e permite cadastrar, editar e excluir usando a API. | Explica que não é possível alterar dados sem o servidor; a cópia é apenas para consulta. |

A cópia de reserva é uma fotografia dos dados no momento em que foi preparada. Alterações feitas na API não atualizam automaticamente o JSON; para atualizar a reserva, edite `portfolio-react/public/projetos-reserva.json` e publique o site novamente.

## Configuração da API

O endereço da API foi retirado do código e configurado em `portfolio-react/.env`, pela variável `VITE_API_URL`. O modelo está em `.env.example`. Para mudar o endereço, edite essa variável antes de gerar a publicação. Ela contém somente o endereço público da API, nunca senhas ou tokens. Não coloque credenciais no front-end.

A API fica em `api-node/` e utiliza o banco `dwii_db`. Para executar no Codespace:

```bash
sudo service mariadb start
cd api-node
npm install
node server.js
```

Deixe a porta 3000 acessível para o front-end. As rotas de leitura são `GET /api/projetos` e `GET /api/tecnologias`. O login usa `POST /api/login`; criação, edição e exclusão exigem token JWT.

## Histórico

- Aulas 21 a 24: API Node, banco de dados, autenticação e operações protegidas.
- Aulas 25 e 26: criação do front-end React, componentes, listas e formulário.
- Aula 27: integração com a API.
- Aula 28: rotas, login e gestão de projetos.
- Aula 29: publicação, cópia de reserva e tratamento dos cenários com e sem API.

## Matriz da API

| Tela | Pedido à API | Token |
|---|---|---|
| Início | `GET /api/projetos` | Não |
| Catálogo | `GET /api/tecnologias` | Não |
| Gestão (login) | `POST /api/login` | Não |
| Gestão (criação) | `POST /api/projetos` | Sim |
| Gestão (edição) | `PUT /api/projetos/:id` | Sim |
| Gestão (exclusão) | `DELETE /api/projetos/:id` | Sim |
