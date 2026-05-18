# 🎮 Loja de Games

Projeto backend desenvolvido com **NestJS**, **TypeScript** e **Node.js**, simulando uma API para gerenciamento de uma loja de games.

A aplicação foi criada com foco na construção de uma API REST, organização em módulos e separação de responsabilidades entre controllers, services e entidades.

---

## ✨ Sobre o projeto

O projeto **Loja de Games** tem como objetivo representar o backend de uma loja virtual de jogos, permitindo o gerenciamento de produtos e categorias.

A aplicação trabalha com recursos como:

- Cadastro de produtos
- Listagem de produtos
- Atualização de produtos
- Exclusão de produtos
- Cadastro de categorias
- Listagem de categorias
- Organização dos produtos por categoria

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Descrição |
|---|---|
| NestJS | Framework backend para Node.js |
| TypeScript | Linguagem principal do projeto |
| Node.js | Ambiente de execução JavaScript |
| TypeORM | ORM para integração com banco de dados |
| MySQL | Banco de dados relacional |
| Insomnia | Testes das requisições da API |

---

## 📚 Conceitos praticados

- Criação de API REST
- Estrutura de projeto com NestJS
- Controllers
- Services
- Modules
- Entidades
- Injeção de dependência
- CRUD
- Relacionamento entre tabelas
- Validações
- Integração com banco de dados
- Testes de endpoints com Insomnia

---

## ⚙️ Funcionalidades

### 🕹️ Produto

- Criar produto
- Listar todos os produtos
- Buscar produto por ID
- Buscar produto por nome
- Atualizar produto
- Deletar produto

### 🗂️ Categoria

- Criar categoria
- Listar todas as categorias
- Buscar categoria por ID
- Buscar categoria por nome
- Atualizar categoria
- Deletar categoria

---

## 📁 Estrutura do projeto

```txt
loja-de-games/
├── src/
│   ├── categoria/
│   ├── produto/
│   ├── app.controller.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   └── main.ts
├── test/
│   ├── app.e2e-spec.ts
│   └── jest-e2e.json
├── README.md
├── package.json
├── package-lock.json
├── nest-cli.json
├── eslint.config.mjs
├── tsconfig.json
└── tsconfig.build.json
```

---

## 🚀 Como executar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/bruzuppini/loja-de-games.git
```

### 2. Acesse a pasta do projeto

```bash
cd SEU-REPOSITORIO
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure o banco de dados

Verifique as configurações de conexão com o banco no arquivo responsável pela configuração do TypeORM, geralmente no `app.module.ts`.

Exemplo de configuração:

```ts
TypeOrmModule.forRoot({
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",
  password: "sua_senha",
  database: "db_loja_games",
  entities: [__dirname + "/**/*.entity{.ts,.js}"],
  synchronize: true,
});
```

### 5. Execute o projeto

```bash
npm run start:dev
```

A aplicação será iniciada normalmente em:

```txt
http://localhost:4000
```

ou na porta configurada no projeto.

---

## 🔗 Endpoints principais

### Categoria

```http
GET /categorias
GET /categorias/:id
GET /categorias/nome/:nome
POST /categorias
PUT /categorias
DELETE /categorias/:id
```

### Produto

```http
GET /produtos
GET /produtos/:id
GET /produtos/nome/:nome
POST /produtos
PUT /produtos
DELETE /produtos/:id
```

> Os endpoints podem variar de acordo com os nomes definidos nos controllers do projeto.

---

## 🧪 Testes com Insomnia

A API pode ser testada utilizando o **Insomnia** ou outra ferramenta de requisições HTTP.

Exemplo de corpo para cadastro de categoria:

```json
{
  "nome": "RPG",
  "descricao": "Jogos de interpretação e aventura"
}
```

Exemplo de corpo para cadastro de produto:

```json
{
  "nome": "The Legend of Zelda",
  "descricao": "Jogo de aventura e exploração",
  "preco": 299.9,
  "categoria": {
    "id": 1
  }
}
```

---

## 🎯 Objetivo

Este projeto foi desenvolvido para praticar a criação de APIs REST com **NestJS**, utilizando conceitos de backend, banco de dados, CRUD e organização de código em uma aplicação realista.

---

## 👩‍💻 Autor

Desenvolvido por **Bruna Zuppini Bacchiega**.

---

```txt
☾ games, código e lógica em cada endpoint
```
