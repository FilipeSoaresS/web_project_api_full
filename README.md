# EUA Afora - Projeto 18

Este projeto faz parte do Sprint 18 do curso de Desenvolvimento Web Full Stack da TripleTen. Nesta etapa, integrei o front-end em React, desenvolvido nos sprints anteriores, ao back-end com Node.js, Express e MongoDB. A proposta foi trabalhar com uma API própria, desde o registro e a autenticação dos usuários até a publicação da aplicação em um servidor na nuvem.

## Acessar o projeto

- [Aplicação](https://around-68-211-178-0.sslip.io)
- [API](https://api.around-68-211-178-0.sslip.io)

## Funcionalidades

- Cadastro e login de usuários com e-mail e senha.
- Autenticação por JWT, com sessão persistente e proteção das rotas.
- Edição do nome, da descrição e do avatar do perfil.
- Cadastro, visualização e exclusão de cartões com imagens.
- Curtir e descurtir cartões.
- Controle de permissões para impedir que um usuário edite o perfil de outra pessoa ou exclua cartões que não criou.

## Organização do projeto

Organizei a aplicação em duas partes. O `frontend/` concentra os componentes, os estilos e as requisições à API. O `backend/` concentra os modelos do banco de dados, as rotas, os controladores e os middlewares.

## Tecnologias utilizadas

- **Front-end:** HTML, CSS (BEM), JavaScript, React, React Router e Vite.
- **Back-end:** Node.js, Express, MongoDB e Mongoose.
- **Autenticação e validação:** bcrypt, JSON Web Token, Celebrate/Joi e validator.
- **Configuração e implantação:** CORS, Winston, dotenv, ESLint, Microsoft Azure, Nginx, Let's Encrypt e PM2.

No back-end, as senhas são armazenadas em hash e não são retornadas nas respostas da API. As solicitações são validadas antes dos controladores, os erros são tratados de forma centralizada e as solicitações e os erros são registrados em arquivos de log no formato JSON.

## Principais rotas da API

| Método | Rota | Funcionalidade |
| --- | --- | --- |
| POST | `/signup` | Cadastro de usuário |
| POST | `/signin` | Login e geração do JWT |
| GET | `/users` | Listar usuários |
| GET | `/users/me` | Consultar o usuário autenticado |
| GET | `/users/:userId` | Consultar um usuário pelo ID |
| PATCH | `/users/me` | Atualizar o perfil |
| PATCH | `/users/me/avatar` | Atualizar o avatar |
| GET | `/cards` | Listar cartões |
| POST | `/cards` | Criar cartão |
| DELETE | `/cards/:cardId` | Excluir cartão próprio |
| PUT | `/cards/:cardId/likes` | Curtir cartão |
| DELETE | `/cards/:cardId/likes` | Remover curtida |

## Como executar localmente

É necessário ter o Node.js e o MongoDB instalados. Inicie o MongoDB localmente; a aplicação utiliza o banco `aroundb` em `mongodb://localhost:27017/aroundb`.

A partir da pasta raiz do projeto, execute em dois terminais separados:

**Back-end**

```bash
cd backend
npm ci
npm run dev
```

**Front-end**

```bash
cd frontend
npm ci
npm run dev
```

- Front-end: http://localhost:5173
- API: http://localhost:3000

Para verificar o código, utilize `npm run lint` em cada pasta. Para compilar o front-end, execute `npm run build` na pasta `frontend/`.

## Implantação

A aplicação está hospedada em uma máquina virtual Ubuntu no Microsoft Azure. O Nginx serve o front-end e encaminha as solicitações da API para o back-end. Os dois endereços utilizam HTTPS, com certificado Let's Encrypt. O PM2 mantém o servidor em execução e permite sua recuperação automática em caso de falha.

No ambiente de produção, `VITE_API_URL` indica o endereço da API durante a compilação do front-end. As variáveis `NODE_ENV` e `JWT_SECRET` são configuradas no arquivo `.env` diretamente no servidor, sem incluí-lo no repositório.

## Autor

Filipe Soares da Silva

