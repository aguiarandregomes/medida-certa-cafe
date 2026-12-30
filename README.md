# ☕ Medida Certa Café

**Calculadora do Cafezinho Perfeito** — ajuste água, pó e tempo e nunca erre a medida.

Aplicação web responsiva (com suporte a PWA) feita para a cozinha brasileira, que calcula em tempo real a quantidade ideal de café moído, água, temperatura, tempo de infusão e moagem para 5 métodos de preparo.

## ✨ Funcionalidades

- **5 métodos de preparo com cálculo ao vivo:** Coado, Prensa, V60, Espresso e Cold Brew.
- **Quantidade ajustável (1 a 8 xícaras):** controle por botões `−`/`+` ou slider, exibindo o volume total em `ml`, o peso do pó em gramas e a equivalência aproximada em colheres de sopa (`1 colher ≈ 7 g`).
- **3 níveis de intensidade:** **Suave** (`−20%` pó), **Médio** (padrão) e **Forte** (`+25%` pó).
- **Seleção de grão:** **Arábica**, **Conilon** (com aviso prático sobre ser ~30% mais forte) e **Blend**.
- **Dicas por método:** recomendações rápidas de preparo específicas para cada extração.
- **Minhas Receitas:** salve até 12 receitas nomeadas localmente no navegador (`localStorage`, chave `cafezinho-receitas`) para reaplicar com um clique ou remover quando quiser.
- **Compartilhamento prático:** envie a receita formatada direto pelo **WhatsApp** ou copie o texto para a área de transferência.
- **Suporte a PWA:** manifesto web (`manifest.json`), ícones `192×192` e `512×512` e Service Worker (`sw.js`) registrado em builds de produção.

## 📐 Métodos e Proporções

Valores baseados em `src/data/coffeeData.js` (para a intensidade **Médio**):

| Método | Estilo | Água por xícara/dose | Proporção base (pó / água) | Temperatura | Tempo de infusão | Moagem |
| --- | --- | --- | --- | --- | --- | --- |
| **Coado** | Tradicional | 100 ml | 7 g / 100 ml | 92–96°C | 3–4 min | Média (Areia grossa) |
| **Prensa** | Encorpado | 175 ml *(base 350 ml p/ 2 pessoas)* | 7 g / 90 ml | 92–96°C | 4 min | Grossa (Sal grosso) |
| **V60** | Especial | 100 ml | 6 g / 100 ml | 92–96°C | 2:30–3 min | Média-fina (Açúcar cristal) |
| **Espresso** | Intenso | 50 ml *(por dose)* | 8 g / 50 ml | 90–92°C | 25–30 s | Fina (Talco) |
| **Cold Brew** | Gelado | 100 ml | 10 g / 100 ml | Gelada | 12–18 h | Extra-grossa (Grãos quebrados) |

> **Fatores de intensidade:** `Suave` aplica `0,8×` (`−20%` pó), `Médio` mantém `1×` (padrão) e `Forte` aplica `1,25×` (`+25%` pó). A equivalência em colheres considera `1 colher de sopa ≈ 7 g`.

## 🛠️ Tecnologias

- [React 18](https://react.dev/)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)
- Fonte [Nunito](https://fonts.google.com/specimen/Nunito) (Google Fonts)
- PWA (Web App Manifest + Service Worker)

## 🚀 Como Executar Localmente

**Pré-requisitos:** Node.js 18+ e npm.

```bash
git clone https://github.com/aguiarandregomes/medida-certa-cafe.git
cd medida-certa-cafe
npm install
npm run dev
```

Abra o endereço exibido pelo Vite no terminal (normalmente `http://localhost:5173`).

## 📜 Scripts Disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com Vite |
| `npm run build` | Gera o build de produção na pasta `dist/` |
| `npm run preview` | Visualiza localmente o build gerado em `dist/` |

## 📁 Estrutura do Projeto

```text
medida-certa-cafe/
├── public/
│   ├── _redirects        # Regra de fallback SPA para hospedagem estática
│   ├── icon-192.png      # Ícone PWA (192×192)
│   ├── icon-512.png      # Ícone PWA (512×512)
│   ├── manifest.json     # Web App Manifest
│   └── sw.js             # Service Worker (cache offline básico)
├── src/
│   ├── data/
│   │   └── coffeeData.js # Métodos, proporções, dicas e cálculo das receitas
│   ├── App.jsx           # Interface principal, estado e receitas salvas
│   ├── index.css         # Estilos base, Tailwind e fonte Nunito
│   └── main.jsx          # Ponto de entrada e registro do Service Worker (produção)
├── index.html
├── netlify.toml          # Configuração de build, headers e redirects no Netlify
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## ☁️ Deploy (Netlify)

O repositório já inclui [`netlify.toml`](netlify.toml) configurado para deploy automático no Netlify:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Headers:**
  - `/manifest.json` servido com `Content-Type: application/manifest+json`
  - `/sw.js` servido com `Cache-Control: no-cache`
- **Redirect SPA:** `/*` → `/index.html` com status `200` (acompanhado por `public/_redirects`)

O Service Worker (`/sw.js`) é registrado automaticamente apenas em builds de produção (`import.meta.env.PROD`).
