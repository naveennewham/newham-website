<template>
  <section id="deepgrowth" class="section scroll-mt-16 bg-ink-50">
    <div class="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
      <div>
        <p class="eyebrow">DeepGrowth</p>
        <h2 class="h-section mt-3">Website, AI marketing and lead generation in one package</h2>
        <p class="lead mt-4">DeepGrowth is our second product. The team that builds and markets our own sites builds your website, brings the right visitors to it and turns them into enquiries.</p>
        <a :href="DEEPGROWTH_URL" target="_blank" rel="noopener" class="btn-primary mt-8">Visit {{ DEEPGROWTH_HOST }} <i class="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i><span class="sr-only"> (opens in a new tab)</span></a>
      </div>
      <ul class="grid gap-4">
        <li v-for="(s, i) in deepgrowthServices" :key="s.slug">
          <a :href="deepgrowthServiceUrl(s.slug)" target="_blank" rel="noopener" class="card-hover flex items-start gap-4">
            <span class="icon-tile shrink-0" :class="s.ai ? '!bg-ai-50 !text-ai-700' : ''"><i :class="s.icon" aria-hidden="true"></i></span>
            <span class="min-w-0 flex-1">
              <span class="eyebrow">0{{ i + 1 }} · {{ s.stage }}</span>
              <span class="mt-1 flex items-center gap-2 text-lg font-bold text-ink-900">{{ s.name }}<span v-if="s.ai" class="chip-ai">AI</span></span>
              <span class="mt-1 block text-sm leading-relaxed text-ink-600">{{ s.summary }}</span>
            </span>
            <i class="fa-solid fa-arrow-up-right-from-square mt-1 text-xs text-ink-400" aria-hidden="true"></i><span class="sr-only"> (opens {{ DEEPGROWTH_HOST }} in a new tab)</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { DEEPGROWTH_URL, DEEPGROWTH_HOST, deepgrowthServices, deepgrowthServiceUrl } from '~/data/deepgrowth'
</script>
