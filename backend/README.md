# EUA Afora - API RESTful

API RESTful do Projeto 18 da TripleTen. Cadastro, autenticação JWT, operações de usuários e cartões com persistência no MongoDB.

## Execução

Instale as dependências com `npm install` e inicie o MongoDB localmente em `mongodb://localhost:27017/aroundb`.

- `npm start`: inicia o servidor em http://localhost:3000.
- `npm run dev`: inicia o servidor com recarga automática.
- `npm run lint`: verifica o estilo do código.

## Rotas

| Método | Rota | Descrição |
| --- | --- | --- |
| POST | /signup | Cadastro |
| POST | /signin | Login |
| GET | /users | Lista usuários |
| GET | /users/me | Usuário atual |
| GET | /users/:userId | Busca usuário |
| PATCH | /users/me | Atualiza perfil |
| PATCH | /users/me/avatar | Atualiza avatar |
| GET | /cards | Lista cartões |
| POST | /cards | Cria cartão |
| DELETE | /cards/:cardId | Exclui cartão próprio |
| PUT | /cards/:cardId/likes | Curte cartão |
| DELETE | /cards/:cardId/likes | Remove curtida |

As rotas protegidas exigem o JWT no cabeçalho Authorization: Bearer. Em produção, configure NODE_ENV=production e JWT_SECRET no servidor.
