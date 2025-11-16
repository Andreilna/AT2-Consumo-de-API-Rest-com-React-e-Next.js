# Front-end - Catálogo de Filmes

Front-end desenvolvido em React e Next.js para consumir a API de filmes.

## 🚀 Tecnologias

- **Next.js 16.0.3** - Framework React
- **React 19.2.0** - Biblioteca JavaScript
- **CSS Modules** - Estilização modular

## 📋 Pré-requisitos

- Node.js instalado
- API de filmes rodando em `http://localhost:4000`

## 🛠️ Instalação

1. Instale as dependências:
```bash
npm install
```

## ▶️ Execução

Para rodar o projeto em modo de desenvolvimento:

```bash
npm run dev
```

O front-end estará disponível em `http://localhost:3000`

## 📁 Estrutura do Projeto

```
front-end/
├── src/
│   ├── components/
│   │   ├── MovieCard.js          # Componente de card de filme
│   │   ├── MovieCard.module.css  # Estilos do card
│   │   ├── MovieList.js          # Componente de lista de filmes
│   │   └── MovieList.module.css  # Estilos da lista
│   ├── pages/
│   │   └── index.js              # Página principal
│   └── styles/
│       ├── globals.css           # Estilos globais
│       └── Home.module.css      # Estilos da página home
└── package.json
```

## 🎨 Características

- **Componentes Reutilizáveis**: Sistema organizado através de componentes React
- **CSS Modules**: Estilização personalizada e modular
- **Responsivo**: Design adaptável para diferentes tamanhos de tela
- **Tratamento de Erros**: Exibe mensagens de erro quando a API não está disponível
- **Loading State**: Indicador de carregamento durante a busca de dados

## 📡 Consumo da API

O front-end consome o endpoint `GET http://localhost:4000/movies` para listar todos os filmes.

A resposta esperada da API:
```json
{
  "movies": [
    {
      "_id": "...",
      "title": "...",
      "genre": "...",
      "year": 2024,
      "director": "..."
    }
  ]
}
```

## 🎯 Funcionalidades

- ✅ Listagem de filmes
- ✅ Exibição de informações: título, gênero, ano e diretor
- ✅ Interface moderna e responsiva
- ✅ Tratamento de estados (loading, error, empty)
