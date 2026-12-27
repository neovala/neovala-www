import showcaseItems from './showcase-items.json'

export const site = {
  base_url: 'https://neovala.dev',
  title: 'NeoVala Programming Language',
  description:
    'NeoVala is an object-oriented programming language with a self-hosting compiler that generates C code and uses the GObject type system.',

  docs_url: 'https://docs.neovala.dev',
  tutorial_url: 'https://docs.neovala.dev/installation-guide.html',
  language_source_code_url: 'https://github.com/neovala/neovala',
  site_source_code_url: 'https://github.com/neovala/neovala-www',
  license_url: 'https://creativecommons.org/licenses/by-sa/4.0/',
  installation_guide: 'https://docs.neovala.dev/installation-guide.html',

  features: {
    gnome_developer_tutorial:
      'https://developer.gnome.org/documentation/tutorials/beginners/getting_started.html',
    elementary_app_tutorial: 'https://docs.elementary.io/develop/'
  },

  showcase_url: 'https://github.com/vala-lang/awesome-vala',

  tooling: {
    vala_language_server: 'https://github.com/vala-lang/vala-language-server',
    vala_lint: 'https://github.com/vala-lang/vala-lint',
    valadoc: 'https://valadoc.org',
    gnome_builder: 'https://apps.gnome.org/en-GB/app/org.gnome.Builder/',
    vs_code: 'https://marketplace.visualstudio.com/items?itemName=prince781.vala',
    vim: 'https://github.com/arrufat/vala.vim',
    meson: 'https://mesonbuild.com/Vala.html',
    documentation: 'https://docs.neovala.dev/tooling/index.html'
  },

  socials: {
    discourse: 'https://discourse.gnome.org/tag/vala',
    discord: 'https://discord.gg/jtj4fWNskQ',
    // NeoVala doesn't have these accounts yet. Fill a URL in to show its link
    // (the Social Media section appears once at least one is set).
    mastodon: '',
    telegram: '',
    twitter: '',
    reddit: ''
  },

  versions: {
    devel: 'main'
  },
}

export { showcaseItems }
