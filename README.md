# Portfólio Pessoal — Pedro Arthur Rodrigues

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)

Single-Page Application (SPA) desenvolvida em React para apresentar minha trajetória em **Engenharia de Dados & Back-end**, experiências, projetos, certificações oficiais e cursos relevantes.

**➡️ [Acesse a versão ao vivo em parthur.dev](https://parthur.dev/)**

---


## 🚀 Tecnologias Utilizadas

- **Core:** [React.js 18](https://reactjs.org/) + [React Router DOM](https://reactrouter.com/) + `react-router-hash-link`
- **Estilização:** CSS3 com variáveis globais (Design Tokens), Flexbox/Grid responsivo e transições sutis
- **Fontes:** `Inter` e `JetBrains Mono` (Google Fonts)
- **Ícones & Mídia:** [React Icons](https://react-icons.github.io/react-icons/) e [Yet Another React Lightbox](https://yet-another-react-lightbox.com/)
- **Backend Serverless / Deploy:** Vercel (`/api/contact`) + EmailJS

## 📂 Estrutura de Pastas

```text
My-Personal-Portfolio/
├── api/
│   └── contact.js                  # Rota serverless para envio de e-mails
├── public/
│   ├── assets/images/              # Foto profissional, screenshots e badges
│   └── index.html                  # Metadados e importação de fontes
├── src/
│   ├── App.js                      # Roteamento e transições entre páginas
│   ├── App.css                     # Layout global, Hero, botões e rodapé
│   ├── index.css                   # Tokens CSS (Light / Dark Mode)
│   ├── contexts/
│   │   └── ThemeContext.js         # Gerenciamento e persistência de tema
│   ├── data/                       # Dados desacoplados da interface
│   │   ├── aboutData.js
│   │   ├── certificationsData.js
│   │   ├── contactData.js
│   │   ├── coursesData.js
│   │   ├── projectsData.js
│   │   └── skillsData.js
│   └── components/
│       ├── About/                  # Resumo, timeline, skills e idiomas
│       ├── Certifications/         # Grade responsiva + Lightbox
│       ├── Contact/                # Formulário e links de contato
│       ├── Courses/                # Formação técnica e trilhas
│       ├── FeaturedProjects/       # Destaques da Home
│       ├── Header/                 # Barra de navegação fixa
│       ├── Home/                   # Página inicial
│       ├── ProjectModal/           # Modal com galeria acessível
│       ├── Projects/               # Grade de cards de projeto
│       ├── ProjectsPage/           # Catálogo completo com filtros
│       └── ThemeSwitcher/          # Alternador de tema
├── package.json
└── README.md
```

## 💻 Como Executar Localmente

```bash
npm install
npm start
```

> **Dica (Linux):** se ocorrer `Watchpack Error: ENOSPC`, execute com `WATCHPACK_POLLING=true npm start`.

Para gerar o build de produção:

```bash
npm run build
```

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
