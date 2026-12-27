<script setup>
import { computed } from 'vue'
import { useI18n, localeLink } from '../composables/useI18n.js'

const { t } = useI18n()
</script>

<template>
  <section>
    <h2>{{ t.roadmap }}</h2>
    <ul>
      <li>
        <!-- The roadmap is only written in English. -->
        <a :href="localeLink('en', '/roadmap/')">
          {{ t.roadmap }}
        </a>
      </li>
    </ul>
  </section>
</template>
