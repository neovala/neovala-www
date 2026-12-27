<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as allPosts } from '../data/posts.data.js'
import { useI18n, localeLink } from '../composables/useI18n.js'

const { t, code } = useI18n()
// Posts from before the NeoVala rebrand opt in to the old artwork with
// `hero: legacy` in their front matter. Everything else gets the new hero.
const heroes = {
  default: {
    src: withBase('/img/neovala-hero-800.png'),
    srcset: `${withBase('/img/neovala-hero-800.png')} 800w, ${withBase('/img/neovala-hero-1600.png')} 1600w`,
    width: 1600,
    height: 900
  },
  legacy: {
    src: withBase('/img/vala-hero.png'),
    width: 1920,
    height: 1080
  }
}

function heroFor(post) {
  return heroes[post.frontmatter.hero] ?? heroes.default
}

const latest = computed(() => {
  const scoped = allPosts.filter((p) => p.locale === code.value)
  const pool = scoped.length > 0 ? scoped : allPosts.filter((p) => p.locale === 'en')
  return pool.slice(0, 3)
})

function authors(post) {
  const list = post.frontmatter.authors
  if (Array.isArray(list) && list.length > 0) return list.join(', ')
  return 'The NeoVala Team'
}

function formatDate(iso) {
  if (!iso) return ''
  try {
    return new Date(iso).toISOString().slice(0, 10)
  } catch {
    return iso
  }
}
</script>

<template>
  <section>
    <h2>{{ t.blog }}</h2>
    <div class="post-previews">
      <a
        v-for="post in latest"
        :key="post.url"
        :href="withBase(post.url)"
        class="post-preview"
      >
        <img
          :src="heroFor(post).src"
          :srcset="heroFor(post).srcset"
          :sizes="heroFor(post).srcset ? '(min-width: 44rem) 700px, 100vw' : undefined"
          :width="heroFor(post).width"
          :height="heroFor(post).height"
          :alt="post.frontmatter.hero === 'legacy' ? t.legacy_image_description : t.default_image_description"
        />
        <div>
          <div>{{ post.frontmatter.title }}</div>
          <span>{{ authors(post) }}</span>
          <time :datetime="post.frontmatter.date">{{ formatDate(post.frontmatter.date) }}</time>
        </div>
      </a>
    </div>
    <a :href="localeLink(code, '/blog/')">{{ t.view_blog }}</a>
  </section>
</template>
