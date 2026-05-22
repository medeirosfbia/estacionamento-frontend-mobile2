# Gerenciador de Estacionamento

Frontend em Expo/React Native para administrar proprietarios e veiculos usando a API local do projeto.

## Estrutura atual

- `src/app` - rotas e telas ativas da aplicação.
- `src/lib/parking-api.ts` - camada HTTP que consome a API local.
- `src/contexts/ParkingContext.tsx` - estado global de proprietarios e veiculos.
- `src/components/` - cards e inputs reutilizaveis.

## Campos reais do banco

Proprietario:
- `nome`
- `cpf`

Veiculo:
- `placa`
- `ano`
- `mensalidade`
- `fk_proprietario`

## Configuracao

1. Verifique o arquivo [.env](.env) na raiz do projeto.
2. Ajuste `API_BASE_URL` para a URL da sua API local.
3. Em Android Emulator, use `http://10.0.2.2:3000` se o backend estiver rodando na maquina host.

Arquivos de exemplo:
- [.env.example](.env.example)

## Scripts npm

- `npm run start:env` - inicia o Expo carregando o `.env`.
- `npm run web:env` - inicia a versao web com o `.env`.
- `npm run android:env` - inicia o Android com o `.env`.
- `npm run ios:env` - inicia o iOS com o `.env`.

## Instalação

```bash
npm install
```

## Execução

```bash
npm run start:env
```

## Rotas do backend esperadas

O frontend espera estas rotas:

- `GET /proprietario`
- `POST /proprietario`
- `GET /proprietario/:id`
- `PUT /proprietario/:id`
- `DELETE /proprietario/:id`
- `GET /veiculo`
- `POST /veiculo`
- `GET /veiculo/:id`
- `PUT /veiculo/:id`
- `DELETE /veiculo/:id`
- `POST /usuario/register` ou `POST /usuarios/register`
- `POST /usuario/login` ou `POST /usuarios/login`

## Autenticacao

- As telas publicas sao apenas `login` e `registro`.
- As telas `menu`, `cadastro`, `lista` e `editar/[id]` exigem uma sessao com `token`.
- O endpoint de login precisa retornar um `token` no corpo da resposta para liberar o acesso.

## Observacoes

- O app ativo fica em `src/app`.
- O material antigo de produtos foi removido.
- As telas de cadastro e edicao usam apenas os campos reais do banco.
