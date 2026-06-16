# CORRETERIA IA

Site da consultoria especializada em agentes de inteligência artificial para o mercado imobiliário.

## Stack

- **React + Vite** — Framework frontend
- **Framer Motion** — Animações
- **Lucide React** — Ícones
- **CSS Modules** organizado com variáveis

## Estrutura

```
correteria-ia/
├── public/                    # Assets estáticos
│   ├── images/
│   │   ├── agents/           # Imagens dos agentes IA
│   │   ├── examples/         # Exemplos de conversas
│   │   └── logos/            # Logos parceiros
│   └── favicon.svg
├── src/
│   ├── assets/styles/        # CSS global
│   │   ├── variables.css     # Variáveis de design
│   │   ├── global.css        # Estilos base
│   │   ├── animations.css    # Animações keyframes
│   │   ├── components.css    # Componentes globais
│   │   └── sections.css      # Estilos de seções
│   ├── components/           # Componentes reutilizáveis
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── SectionHeader.jsx
│   │   ├── StatCard.jsx
│   │   ├── FeatureCard.jsx
│   │   └── WhatsAppButton.jsx
│   ├── sections/             # Seções da landing page
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Problems.jsx
│   │   ├── Solution.jsx
│   │   ├── AgentsOverview.jsx
│   │   ├── DaniloIA.jsx
│   │   ├── MagnusIA.jsx
│   │   ├── Performance.jsx
│   │   ├── Differentials.jsx
│   │   ├── Ecosystem.jsx
│   │   ├── Audience.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── CustomProjects.jsx
│   │   ├── Testimonials.jsx
│   │   ├── FinalCTA.jsx
│   │   └── Footer.jsx
│   ├── content/              # Dados centralizados
│   │   ├── siteConfig.js     # Configuração do site
│   │   ├── agents.js         # Agentes Danilo IA e Magnus IA
│   │   ├── problems.js       # Problemas resolvidos
│   │   ├── stats.js          # Números de performance
│   │   ├── ecosystem.js      # Ecossistema integrado
│   │   ├── audience.js       # Públicos atendidos
│   │   ├── steps.js          # Como funciona (passos)
│   │   ├── testimonials.js   # Depoimentos (preparado)
│   │   ├── examples.js       # Exemplos (preparado)
│   │   └── navigation.js     # Links de navegação
│   ├── utils/
│   │   └── whatsapp.js       # Gerador de links WhatsApp
│   ├── App.jsx               # Composição da aplicação
│   └── main.jsx              # Entry point
├── index.html
├── package.json
└── README.md
```

## Como usar

### 1. Instalar dependências

```bash
npm install
```

### 2. Desenvolvimento

```bash
npm run dev
```

### 3. Build para produção

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/`.

## Personalização

### Conteúdo

Edite os arquivos em `src/content/` para alterar textos, dados de contato ou adicionar depoimentos.

### Imagens dos Agentes

Substitua os placeholders em `public/images/agents/`:
- `danilo-ia-hero.png` — Hero do Danilo IA
- `danilo-ia-card.png` — Card do Danilo IA
- `magnus-ia-hero.png` — Hero do Magnus IA
- `magnus-ia-card.png` — Card do Magnus IA

### Cores e Estilos

Edite `src/assets/styles/variables.css` para alterar paleta de cores, fontes e espaçamentos.

## Deploy no Replit

1. Crie um novo projeto no Replit (template: React)
2. Faça upload dos arquivos
3. Execute `npm run dev` para preview
4. Use a seção "Deployments" para publicar

## SEO

O site já inclui:
- Meta tags de descrição e palavras-chave
- Open Graph para compartilhamento
- Título otimizado
- Estrutura preparada para futuro blog/CMS

## Licença

© Danilo da S. Rodrigues Consultoria Imobiliária. Todos os direitos reservados.
