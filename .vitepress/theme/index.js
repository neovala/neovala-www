import Layout from './Layout.vue'
import NotFoundLayout from './layouts/NotFoundLayout.vue'
import PredefinedCtaStack from './components/PredefinedCtaStack.vue'
import CtaStack from './components/CtaStack.vue'
import './styles/main.scss'

// When the site is served from a sub-path on a shared host, sibling
// projects such as /neovala-docs/ can share this site's origin. VitePress'
// router intercepts every same-origin link that has no `target` attribute and
// tries to render it as one of our own pages, which breaks those links.
// Mark same-origin links that point outside our base as `_self` before the
// router sees the click so the browser navigates normally.
//
// Order matters: the router listens on `window` in the capture phase and is
// created after this module is evaluated, so registering at module load (not
// in `enhanceApp`) is what makes this listener run first.
function bypassRouterForForeignPaths() {
  const base = import.meta.env.BASE_URL
  const baseNoSlash = base.replace(/\/$/, '')

  window.addEventListener(
    'click',
    (e) => {
      const link = e.target instanceof Element ? e.target.closest('a') : null
      if (!link || link.hasAttribute('target') || link.hasAttribute('download')) return

      const href = link.getAttribute('href')
      if (href == null) return

      const url = new URL(href, link.baseURI)
      if (url.origin !== location.origin) return
      if (url.pathname.startsWith(base) || url.pathname === baseNoSlash) return

      link.setAttribute('target', '_self')
    },
    true
  )
}

if (typeof window !== 'undefined') bypassRouterForForeignPaths()

export default {
  Layout,
  NotFound: NotFoundLayout,
  enhanceApp({ app }) {
    app.component('PredefinedCtaStack', PredefinedCtaStack)
    app.component('CtaStack', CtaStack)
  }
}
