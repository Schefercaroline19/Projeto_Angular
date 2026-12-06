# Portfólio — Entrega C (Aula 29)

**Repositório público:** https://github.com/Schefercaroline19/Projeto_Angular  
**Site publicado:** https://schefercaroline19.github.io/Projeto_Angular/

## Publicação

O front-end publicado é a aplicação React em `portfolio-react/`. O GitHub Pages serve os arquivos gerados em `docs/`. O endereço público do projeto usa o caminho-base `/Projeto_Angular/`.

Para gerar uma nova versão:

```bash
cd portfolio-react
npm install
npm run publicar
cd ..
git add docs portfolio-react README.md
git commit -m "Aula 29: publica o Portfolio"
git push
```

O site deve abrir mesmo quando a API estiver desligada. Nesse caso, a tela inicial informa que não conseguiu carregar os projetos. Para demonstrar os dados reais, inicie o Codespace, o MariaDB e a API Node, e disponibilize a porta 3000.

## API em Node

A API fica em `api-node/` e utiliza o banco `dwii_db`. Para executar:

```bash
sudo service mariadb start
cd api-node
npm install
node server.js
```

As rotas de leitura incluem `GET /api/projetos` e `GET /api/tecnologias`. O login é feito por `POST /api/login`; as operações de criação, edição e exclusão exigem token JWT.

## Histórico

- Aulas 21 a 24: API Node, banco de dados, autenticação e operações protegidas.
- Aulas 25 e 26: criação do front-end React, componentes, listas e formulário.
- Aula 27: integração com a API.
- Aula 28: rotas, login e gestão de projetos.
- Aula 29: publicação do portfólio no GitHub Pages.

## Matriz da API

| Tela | Pedido à API | Token |
|---|---|---|
| Início / Catálogo | `GET /api/projetos` | Não |
| Gestão (login) | `POST /api/login` | Não |
| Gestão (criação) | `POST /api/projetos` | Sim |
| Gestão (edição) | `PUT /api/projetos/:id` | Sim |
| Gestão (exclusão) | `DELETE /api/projetos/:id` | Sim |
