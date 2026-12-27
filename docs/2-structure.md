# Structure

## Directories

- `.github/` - GitHub-specific data is stored here. `.github/workflows/deploy-website.yaml` installs Bun, builds the site with `bun run docs:build`, and deploys `.vitepress/dist` to GitHub Pages with [actions/upload-pages-artifact](https://github.com/actions/upload-pages-artifact) and [actions/deploy-pages](https://github.com/actions/deploy-pages).
- `.vitepress/` - VitePress configuration, custom theme, and data modules.
  - `config.mjs` - Site metadata, locales, markdown/shiki configuration, and `<head>` tags.
  - `data/` - Site-wide data loaded by Vue components and layouts (`site.js`, `showcase-items.json`).
  - `locales/` - One JavaScript module per language (`en.js`, `cs.js`, `fr.js`, `pt_BR.js`, `ru.js`, `zh_CN.js`) plus an `index.js` that re-exports them.
  - `shiki/` - Custom TextMate grammars registered with Shiki. `vala.tmLanguage.json` is the upstream grammar from [vala-lang/vala-vscode](https://github.com/vala-lang/vala-vscode), converted from YAML to JSON by `scripts/refresh-vala-grammar.mjs`.
  - `theme/` - The custom VitePress theme: Vue components, layouts, composables, and the SCSS entry point.
- `blog/` - English blog posts as markdown files. Each file's slug becomes the URL.
- `about/` - The English About page (`about/index.md`).
- `<locale>/` (for example `cs/`, `fr/`, `pt_BR/`, `ru/`, `zh_CN/`) - Translations of the home, About, and blog pages. Each locale mirrors the structure at the repository root.
- `index.md` - The English home page, rendered with the home layout.
- `docs/` - The directory where this contributor guide lives.
- `public/` - Static assets copied verbatim into the build output. Files in the root (`favicon.ico`, icons, `site.webmanifest`, `humans.txt`, etc.) are served from the site root.
  - `fonts/` - Inter variable and static web fonts (`.woff` / `.woff2`).
  - `icons/` - Spritemap (containing icons used throughout the website) and showcase icons.
    - `showcase/` - Showcase icons.
  - `img/` - Generic images used across the site. `neovala-hero-wide.png` (1200×630) is used in link embeds (`og:image` / `twitter:image`), and `neovala-hero-800.png` / `neovala-hero-1600.png` are the 1× and 2× versions of the default image for blog posts, served through `srcset`. `vala-hero.png` (1920×1080) is the legacy hero for posts from before the NeoVala rebrand; those posts opt in with `hero: legacy` in their front matter.
  - `js/` - JavaScript files included via `<script>` tags.
- `.vitepress/theme/styles/` - Sass/SCSS source for the custom theme. `main.scss` is the entry point imported by `theme/index.js`; it pulls in the baseline layers (`reset`, `typography`, `base`, `utils`) and the site chrome (`components/`). Page-specific layers (`index.scss`, `blog.scss`, `blog-post.scss`) are loaded from their matching Vue layout via `<style lang="scss">` so each page only ships the CSS it needs.
  - `components/` - Styles for small, reusable pieces of markup used across the site (header nav, footer, feature/CTA blocks, Shiki code blocks, etc.).
  - `utils/` - Utilities consumed by other Sass files (container widths, etc.).
- `scripts/` - Scripts run with `bun run`. `generate-atom.mjs` writes the Atom feeds into `.vitepress/dist/` after `vitepress build`. `refresh-vala-grammar.mjs` regenerates `.vitepress/shiki/vala.tmLanguage.json` from upstream.

## Root files

- **`package.json`** - Lists the JavaScript dependencies (VitePress, Vue, Sass, gray-matter, Prettier) and the `bun run` tasks (`docs:dev`, `docs:build`, `docs:preview`, `format`).
- **`bun.lock`** - Bun's lockfile, committed for reproducible installs.
- **`.vitepress/config.mjs`** - The main VitePress configuration file.
- `.editorconfig` - Cross-editor settings for keeping consistent formatting.
- `.gitignore` - Defines files and directories that git should ignore (`node_modules/`, `.vitepress/cache/`, `.vitepress/dist/`, etc.).
- `.prettierignore` - Defines files and directories that Prettier should ignore.
- `.prettierrc` - Defines overrides for how Prettier should format code in this repository.
- `Dockerfile` / `.devcontainer.json` - A Bun-based container image that runs `bun run docs:dev` on port 5173 for a reproducible development environment.
- `LICENSE` - The website's license information.
- `README.md` - The repository's README file. The first file we expect people to read to understand the repository.
