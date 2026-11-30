# AutoX — Official Website

[![Deploy](https://github.com/auto-future/autox-doc-web/actions/workflows/deploy.yml/badge.svg)](https://github.com/auto-future/autox-doc-web/actions/workflows/deploy.yml)

🌐 **Website**: [autox.io](https://autox.io)

Official website for **AutoX** — open-source, local-first AI automation platform.

## Quick Start

```bash
npm install
npm run dev     # Dev server at localhost:5173
npm run build   # Production build
npm run preview # Preview production build
```

## Structure

```
docs/
├── .vitepress/config.mjs    # Site configuration
├── index.md                  # Homepage
├── about.md                  # About page
├── contact.md                # Contact (WeChat: ssyj888666888)
├── features/                 # Feature docs
├── docs/                     # User documentation
├── download/                 # Download page
└── public/                   # Static assets (CNAME, robots.txt, llms.txt)
```

## Deploy

Push to `main` triggers GitHub Pages deploy with custom domain `autox.io`.

## Links
- **AutoX App**: [github.com/auto-future/AutoX](https://github.com/auto-future/AutoX)
- **Website**: [autox.io](https://autox.io)
- **Contact**: WeChat `ssyj888666888` | autox@autox.io

## License
MIT
