# Portal de Viagens 🌍✈️

Aplicação web desenvolvida em **Next.js** que simula um portal de viagens, exibindo destinos turísticos ao redor do mundo com informações detalhadas.

## 📋 Sobre o Projeto

Este projeto foi desenvolvido para demonstrar conceitos fundamentais do Next.js:

- **Rotas baseadas em arquivos** (file-based routing)
- **Rotas dinâmicas** com parâmetros
- **Componentes reutilizáveis** (Layout, CardDestino)
- **CSS Modules** para estilização isolada
- **Navegação com next/link**
- **Otimização de imagens com next/image**
- **Static Site Generation (SSG)**

## 🚀 Funcionalidades

- **Página Inicial**: Apresentação do portal com cards de recursos
- **Listagem de Destinos**: Grid responsivo com 6 destinos turísticos
- **Detalhes do Destino**: Página individual para cada destino com informações completas
- **Navegação Fluida**: Menu persistente em todas as páginas
- **Design Responsivo**: Interface adaptada para desktop, tablet e mobile

## 🛠️ Tecnologias Utilizadas

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **CSS Modules**
- **Unsplash** (imagens dos destinos)

## 📁 Estrutura do Projeto

```
portal-viagens/
├── app/
│   ├── destinos/
│   │   ├── [id]/
│   │   │   ├── page.tsx          # Rota dinâmica para detalhes
│   │   │   └── page.module.css
│   │   ├── page.tsx               # Listagem de destinos
│   │   └── page.module.css
│   ├── page.tsx                   # Página inicial
│   ├── page.module.css
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── Layout/
│   │   ├── Layout.tsx
│   │   └── Layout.module.css
│   └── CardDestino/
│       ├── CardDestino.tsx
│       └── CardDestino.module.css
├── data/
│   └── destinos.ts                # Dados dos destinos
└── next.config.ts
```

## 🎯 Conceitos Aplicados

### 1. Rotas Baseadas em Arquivos
- `/` → `app/page.tsx`
- `/destinos` → `app/destinos/page.tsx`
- `/destinos/[id]` → `app/destinos/[id]/page.tsx`

### 2. Rotas Dinâmicas
A pasta `[id]` cria rotas dinâmicas como:
- `/destinos/paris`
- `/destinos/toquio`
- `/destinos/nova-york`

### 3. Componentes Reutilizáveis
- **Layout**: Estrutura comum (header/footer) para todas as páginas
- **CardDestino**: Card visual para exibir resumo dos destinos

### 4. CSS Modules
Cada componente tem seu próprio arquivo `.module.css`, garantindo escopo isolado e prevenindo conflitos de estilos.

### 5. Static Site Generation (SSG)
Uso de `generateStaticParams()` para gerar páginas estáticas em build time, melhorando performance.

## 🎨 Destinos Incluídos

1. **Paris** 🇫🇷 - França
2. **Tóquio** 🇯🇵 - Japão
3. **Nova York** 🇺🇸 - Estados Unidos
4. **Barcelona** 🇪🇸 - Espanha
5. **Rio de Janeiro** 🇧🇷 - Brasil
6. **Dubai** 🇦🇪 - Emirados Árabes Unidos

## 💻 Como Executar

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Instalação

```bash
# Clone o repositório (ou navegue até a pasta do projeto)
cd portal-viagens

# Instale as dependências
npm install

# Execute em modo de desenvolvimento
npm run dev
```

Acesse http://localhost:3000 no navegador.

### Build para Produção

```bash
# Gerar build otimizado
npm run build

# Executar versão de produção
npm start
```

## 📱 Responsividade

A aplicação é totalmente responsiva com breakpoints em:
- **Desktop**: > 768px
- **Mobile**: ≤ 768px

## 🎨 Paleta de Cores

- **Gradiente Principal**: `#667eea` → `#764ba2`
- **Texto Principal**: `#2d3748`
- **Texto Secundário**: `#4a5568`
- **Background**: `#f7fafc`
- **Cards**: `#ffffff`

## 📝 Conceitos de Next.js Demonstrados

- ✅ App Router (Next.js 13+)
- ✅ Server Components
- ✅ File-based Routing
- ✅ Dynamic Routes
- ✅ CSS Modules
- ✅ Image Optimization
- ✅ Link Component
- ✅ TypeScript
- ✅ generateStaticParams
- ✅ notFound() function

## 📚 Aprendizados

Este projeto cobre:
- Estruturação de projetos Next.js
- Organização de componentes e páginas
- Estilização com CSS Modules
- Tipagem com TypeScript
- Rotas e navegação no Next.js
- Otimização de imagens
- Boas práticas de design e UX

## 🔗 Links Úteis

- [Documentação Next.js](https://nextjs.org/docs)
- [React](https://react.dev/)
- [CSS Modules](https://github.com/css-modules/css-modules)

---

Desenvolvido com ❤️ para aprendizado de Next.js


## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
