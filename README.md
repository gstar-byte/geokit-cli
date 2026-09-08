# GEOKit CLI [![npm version](https://img.shields.io/badge/version-0.1.0-blue.svg)](https://github.com/gstar-byte/geokit-cli) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

> Official command-line companion for [**GEOKit**](https://geokit.site) — The free, privacy-first Generative Engine Optimization (GEO) & AI SEO Toolkit.

---

## ⚡ Quick Start

### 1. NPX (Node.js)
```bash
npx @gstar-byte/geokit-cli audit https://yoursite.com
```

### 2. Docker (Zero Node.js dependency)
```bash
docker run --rm ghcr.io/gstar-byte/geokit-cli audit https://yoursite.com
```

### 3. Homebrew (macOS / Linux)
```bash
brew install gstar-byte/tap/geokit
geokit audit https://yoursite.com
```

### 4. Python (PyPI)
```bash
pip install geokit-cli
geokit audit https://yoursite.com
```

---

## 🛠️ Features

* 🤖 **`/llms.txt` Endpoint Check**: Verify whether your website has implemented a machine-readable summary for LLMs.
* 🛡️ **AI Crawler Audit**: Analyze `robots.txt` for explicit crawler rules targeting `GPTBot`, `PerplexityBot`, `ClaudeBot`, and `Applebot-Extended`.
* 📊 **AI Readiness Score**: Calculate an instant score (0-100) reflecting how easily generative AI search engines can ingest and cite your pages.

---

## 🌐 Online Web Toolkit

For deep schema builders, sitemap validators, and live crawler sandboxes, use our free browser tools at [**GEOKit.site**](https://geokit.site):

* [**llms.txt Generator**](https://geokit.site/tools/llms-txt-generator) — Visual builder to create specification-compliant `llms.txt` files.
* [**AI Robots.txt Generator**](https://geokit.site/tools/ai-robots-txt-generator) — Fine-tune permissions for 15+ AI user-agents.
* [**JSON-LD Schema Builder**](https://geokit.site/tools/schema-generator) — Generate AI-friendly FAQ, Article, and Product schemas.
* [**AI Search Grader**](https://geokit.site/tools/ai-search-grader) — In-depth semantic heading and token density analysis.
* [**Embeddable AI Badge**](https://geokit.site/badge) — Display your verified score with a free badge.

---

## 📄 License

MIT © [GEOKit](https://geokit.site)
