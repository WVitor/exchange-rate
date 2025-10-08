
# 📈 Projeto Angular - ActionLabs Exchange Rate

Este projeto em Angular consome a API de cotações da [AwesomeAPI](https://economia.awesomeapi.com.br/json/daily) para exibir dados de câmbio, como o valor do dólar americano em relação ao real brasileiro.

## 🚀 Scripts disponíveis

Você pode usar os seguintes scripts no `package.json` para executar o projeto:

| Script       | Comando                   | Descrição                                                            |
| ------------ | ------------------------- | -------------------------------------------------------------------- |
| `start`      | `npm start` ou `ng serve` | Inicia o projeto em modo de **desenvolvimento** com dados mockados.  |
| `start-prod` | `npm run start-prod`      | Inicia o projeto em modo **produção** com a API real (requer token). |
| `build`      | `npm run build`           | Gera o build de produção da aplicação (requer token).                |

---

## ⚙️ Configurações de Ambiente

A aplicação utiliza dois ambientes:

### 🌱 Desenvolvimento (`environment.ts`)

* **API:** mockada localmente.
* **Token:** não é necessário.
* **Mock de dados:** definido diretamente no arquivo `environment.ts`.
* **Uso recomendado:** para testes locais, desenvolvimento e simulações offline.

```ts
export const environment = {
  production: false,
  apiUrl: '',
  token: '',
  dataCurrentMock: [ ... ],
  dataHistoryMock: [ ... ]
};
```

### 🚀 Produção (`environment.prod.ts`)

* **API:** `https://economia.awesomeapi.com.br/json/daily`
* **Token:** **necessário** para autenticação (adicione manualmente no arquivo).
* **Mock:** não utilizado.
* **Uso recomendado:** em ambientes reais, onde os dados vêm diretamente da API.

```ts
export const environment = {
  production: true,
  apiUrl: 'https://economia.awesomeapi.com.br/json/daily',
  token: 'SUA_CHAVE_DE_AUTENTICAÇÃO',
  dataCurrentMock: [],
  dataHistoryMock: []
};
```

> ⚠️ **Atenção:** Certifique-se de preencher o campo `token` no arquivo `environment.prod.ts` antes de rodar em produção.

---

## 📦 Instalação

1. Instale as dependências:

   ```bash
   npm install
   ```

---

## ▶️ Execução

### Modo Desenvolvimento (com mocks)

```bash
npm start
```

> Utiliza os dados mockados contidos no `environment.ts`.

### Modo Produção (API real)

```bash
npm run start-prod
```

> Requer o token configurado no `environment.prod.ts`.

---

## 🛠️ Build para Produção

Para gerar a versão final da aplicação, execute:

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/`.

---

## 🔗 API Utilizada

* **Nome:** AwesomeAPI Cotações
* **Endpoint:** [`https://economia.awesomeapi.com.br/json/daily`](https://economia.awesomeapi.com.br/json/daily)
* **Documentação:** [https://docs.awesomeapi.com.br](https://docs.awesomeapi.com.br)

