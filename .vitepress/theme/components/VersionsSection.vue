<script setup>
import { useI18n } from '../composables/useI18n.js'
import { useSiteData } from '../composables/useSiteData.js'

const { t } = useI18n()
const site = useSiteData()
</script>

<template>
  <section>
    <h2>{{ t.current_versions }}</h2>
    <ul>
      <li>
        <a :href="`${site.language_source_code_url}/commits/${site.versions.devel}`">
          NeoVala {{ site.versions.devel }}
        </a>
        ({{ t.devel }})
      </li>
    </ul>
    <a :href="site.installation_guide">{{ t.install_how }}</a>
  </section>
</template>
