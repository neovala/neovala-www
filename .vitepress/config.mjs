import { defineConfig } from 'vitepress'
import { localeMessages, supportedLocales, defaultLocale } from './locales/index.js'
import { site } from './data/site.js'
import valaGrammar from './shiki/vala.tmLanguage.json'

// The site is served from the root of its domain. Both can be overridden
// to build for a sub-path or another origin.
const base = process.env.SITE_BASE ?? '/'
const siteUrl = process.env.SITE_URL ?? site.base_url
const withBase = (path) => `${base.replace(/\/$/, '')}${path}`

const embedImage = `${siteUrl.replace(/\/$/, '')}/img/neovala-hero-wide.png`

const commonHead = [
  ['meta', { name: 'theme-color', content: '#7239b3' }],
  ['meta', { name: 'apple-mobile-web-app-title', content: 'NeoVala' }],
  ['meta', { property: 'og:image', content: embedImage }],
  ['meta', { property: 'og:image:width', content: '1200' }],
  ['meta', { property: 'og:image:height', content: '630' }],
  ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ['meta', { name: 'twitter:image', content: embedImage }],
  ['link', { rel: 'icon', type: 'image/png', sizes: '96x96', href: withBase('/favicon-96x96.png') }],
  ['link', { rel: 'icon', type: 'image/svg+xml', href: withBase('/favicon.svg') }],
  ['link', { rel: 'shortcut icon', href: withBase('/favicon.ico') }],
  ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: withBase('/apple-touch-icon.png') }],
  ['link', { rel: 'manifest', href: withBase('/site.webmanifest') }],
  ['link', { type: 'text/plain', rel: 'author', href: withBase('/humans.txt') }],
  [
    'link',
    {
      rel: 'alternate',
      type: 'application/atom+xml',
      title: 'NeoVala - Feed',
      href: withBase('/atom.xml')
    }
  ]
]

// Locale → VitePress `lang` attribute (BCP-47 style).
const langAttr = {
  en: 'en',
  cs: 'cs',
  fr: 'fr',
  pt_BR: 'pt-BR',
  ru: 'ru',
  zh_CN: 'zh-CN'
}

function buildLocales() {
  const out = {}
  for (const code of supportedLocales) {
    const t = localeMessages[code]
    const entry = {
      label: t.lang_label,
      lang: langAttr[code],
      title: t.site_title,
      description: t.site_description,
      themeConfig: {
        nav: [
          { text: t.about, link: code === defaultLocale ? '/about/' : `/${code}/about/` },
          { text: t.documentation, link: site.docs_url },
          {
            text: t.community,
            link: code === defaultLocale ? '/#community' : `/${code}/#community`
          },
          { text: t.blog, link: code === defaultLocale ? '/blog/' : `/${code}/blog/` },
          // Governance is only written in English.
          { text: t.governance, link: '/governance/' },
          { text: t.source_code, link: site.language_source_code_url }
        ]
      }
    }
    if (code === defaultLocale) {
      out.root = entry
    } else {
      out[code] = entry
    }
  }
  return out
}

export default defineConfig({
  title: site.title,
  description: site.description,
  base,
  cleanUrls: true,
  lastUpdated: false,
  sitemap: { hostname: new URL(siteUrl).origin },

  // Only the per-locale content trees at the repo root and inside each
  // locale folder should produce pages. Everything else - contributor
  // docs, README etc. is excluded so it doesn't
  // leak into the build.
  srcExclude: ['**/README.md', 'docs/**'],

  head: commonHead,

  locales: buildLocales(),

  markdown: {
    theme: {
      light: 'one-light',
      dark: 'one-dark-pro'
    },
    // Shiki has no built-in Vala grammar, so we ship the upstream
    // vala-lang/vala-vscode grammar and register it here. Without
    // this, fenced ```vala blocks would render as plain text. The
    // JSON is regenerated from the upstream YAML by
    // `bun run scripts/refresh-vala-grammar.mjs`.
    languages: [
      {
        ...valaGrammar,
        name: 'vala',
        aliases: ['vapi']
      }
    ]
  },

  themeConfig: {
    siteData: site
  },

  // Use Sass’s modern embedded compiler API (not Vite’s default `legacy` API).
  // See https://sass-lang.com/d/legacy-js-api and Vite `css.preprocessorOptions.scss.api`.
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler'
        }
      }
    }
  }
})
