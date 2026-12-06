# Portfólio — Entrega B (Aula 29)

**Repositório público:** https://github.com/Schefercaroline19/Projeto_Angular  
**Site publicado:** https://schefercaroline19.github.io/Projeto_Angular/

## Publicação

O front-end publicado é a aplicação React em `portfolio-react/`. O GitHub Pages serve os arquivos gerados em `docs/`. O caminho-base do site é `/Projeto_Angular/`, configurado no `vite.config.js` e no `BrowserRouter`. O script `publicar` gera `docs/index.html` e `docs/404.html`. O workflow do GitHub Actions executa a instalação, o build e atualiza `docs/` quando há mudanças no front-end React.

Para gerar uma nova versão manualmente:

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

## Atualização dos projetos e do CSS

Quando um projeto novo é cadastrado pela Gestão, ele é gravado na API; o Início consulta a API sempre que a página é aberta, por isso o projeto aparece sem precisar publicar o site novamente.  
O CSS faz parte dos arquivos estáticos do front-end: depois de alterar estilos, é necessário gerar um novo build e publicar a pasta `docs/` para que a mudança apareça no GitHub Pages.

## Configuração segura da API

Não deixe senhas ou segredos escritos nos arquivos do projeto. A API Node lê `DB_PASSWORD` para acessar o MariaDB e `JWT_SECRET` para assinar os tokens. A conexão PHP também lê `DB_PASSWORD` do ambiente. Os nomes e valores de exemplo estão em `api-node/.env.example`; o arquivo é apenas um modelo e não contém credenciais reais.

No GitHub Codespaces, cadastre `DB_PASSWORD` e `JWT_SECRET` em Settings → Secrets and variables → Codespaces e reinicie o Codespace para carregar as variáveis. Use uma senha do banco e um segredo JWT fortes e diferentes. Se a credencial antiga já foi publicada no histórico do Git, troque também a senha do usuário `dwii_user` no MariaDB: remover o valor do arquivo atual não apaga commits antigos.

A API fica em `api-node/` e utiliza o banco `dwii_db`. Para executar no Codespace, com as variáveis configuradas:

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
- Aula 29: publicação, cópia de reserva, rota 404 e tratamento dos cenários com e sem API.

## Matriz da API

| Tela | Pedido à API | Token |
|---|---|---|
| Início | `GET /api/projetos` | Não |
| Catálogo | `GET /api/tecnologias` | Não |
| Gestão (login) | `POST /api/login` | Não |
| Gestão (criação) | `POST /api/projetos` | Sim |
| Gestão (edição) | `PUT /api/projetos/:id` | Sim |
| Gestão (exclusão) | `DELETE /api/projetos/:id` | Sim |
