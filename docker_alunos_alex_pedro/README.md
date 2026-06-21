# Trabalho Prático - Docker, MySQL, Nginx e Wireshark

Sistema de cadastro e listagem de alunos/usuários usando Docker Compose, API Node.js, MySQL, front-end HTML/CSS/JS e Nginx como proxy reverso.

## Integrantes
- Alex do Nascimento Soares - 202119481
- Pedro Carletti Marinho - 202117749

## Como executar

```bash
docker-compose up --build
```

Depois acesse no navegador:

```text
http://localhost
```

## Rotas da API

Pelo Nginx:
- `GET /api/users`
- `POST /api/users`

Internamente no container da API:
- `GET /users`
- `POST /users`

## Teste via cURL

```bash
curl -X POST http://localhost/api/users \
  -H "Content-Type: application/json" \
  -d '{"nome":"Alex do Nascimento Soares","matricula":"202119481"}'

curl http://localhost/api/users
```

## Containers
- `alunos_nginx`: proxy reverso e servidor do front-end na porta 80.
- `alunos_api`: API Node.js na porta interna 3000.
- `alunos_mysql`: banco MySQL na porta interna 3306.
