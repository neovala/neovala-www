<script setup>
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n.js'
import { useSiteData } from '../composables/useSiteData.js'
import SpriteIcon from './SpriteIcon.vue'

const { t } = useI18n()
const site = useSiteData()

// Only show the Social Media section once at least one account URL is set.
const hasSocialLinks = computed(() =>
  ['mastodon', 'twitter', 'telegram', 'reddit'].some((name) => site.value.socials[name])
)
</script>

<template>
  <section>
    <h2 id="community">{{ t.community }}</h2>
    <dl class="features">
      <div>
        <dt>
          <div>
            <SpriteIcon name="discourse" />
            {{ t.forums }}
          </div>
        </dt>
        <dd>{{ t.forums_description }}</dd>
        <dd><a :href="site.socials.discourse">{{ t.discourse_forums }}</a></dd>
      </div>
      <div>
        <dt>
          <div>
            <SpriteIcon name="discord" />
            {{ t.community_server }}
          </div>
        </dt>
        <dd>{{ t.community_server_description }}</dd>
        <dd><a :href="site.socials.discord">{{ t.discord_server }}</a></dd>
      </div>
    </dl>

    <template v-if="hasSocialLinks">
      <h2>{{ t.social_media }}</h2>
      <div class="prose">
        <p>{{ t.follow_vala_project }}</p>
        <ul class="social-links">
          <li v-if="site.socials.mastodon">
            <a rel="me" :href="site.socials.mastodon">
              <SpriteIcon name="mastodon" />Mastodon
            </a>
          </li>
          <li v-if="site.socials.twitter">
            <a :href="site.socials.twitter">
              <SpriteIcon name="twitter" />Twitter
            </a>
          </li>
          <li v-if="site.socials.telegram">
            <a :href="site.socials.telegram">
              <SpriteIcon name="telegram" />Telegram
            </a>
          </li>
          <li v-if="site.socials.reddit">
            <a :href="site.socials.reddit">
              <SpriteIcon name="reddit" />Reddit
            </a>
          </li>
        </ul>
      </div>
    </template>
  </section>
</template>
