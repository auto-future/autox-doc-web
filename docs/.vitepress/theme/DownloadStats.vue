<script setup>
import { ref, onMounted, computed } from 'vue'

const props = defineProps({
  locale: { type: String, default: 'en' }
})

const loading = ref(true)
const error = ref('')
const stats = ref(null)

const REPO = 'auto-future/AutoX'
const API_URL = `https://api.github.com/repos/${REPO}/releases?per_page=100`

const t = computed(() => {
  return props.locale === 'zh' ? {
    title: '桌面端下载统计',
    total: '累计下载量',
    latest: '最新版本下载量',
    releases: '已统计版本数',
    loading: '正在加载下载数据…',
    error: '暂时无法获取下载统计（GitHub API 限流），请稍后刷新重试。'
  } : {
    title: 'Desktop Download Stats',
    total: 'Total Downloads',
    latest: 'Latest Release Downloads',
    releases: 'Tracked Releases',
    loading: 'Loading download stats…',
    error: 'Unable to load download stats (GitHub API rate limit). Please refresh later.'
  }
})

function formatNumber(n) {
  return Number(n).toLocaleString(props.locale === 'zh' ? 'zh-CN' : 'en-US')
}

function isDesktopAsset(name) {
  return /^AutoX-desktop.*\.(exe|msi|dmg|AppImage|deb)$/i.test(name)
}

async function loadStats() {
  loading.value = true
  error.value = ''
  try {
    const res = await fetch(API_URL, { headers: { Accept: 'application/vnd.github+json' } })
    if (!res.ok) {
      throw new Error(`GitHub API responded with ${res.status}`)
    }
    const releases = await res.json()
    let total = 0
    let latest = 0
    let tracked = 0
    if (Array.isArray(releases)) {
      releases.forEach((release, idx) => {
        const assets = Array.isArray(release.assets) ? release.assets : []
        const desktopAssets = assets.filter(a => isDesktopAsset(a.name))
        if (desktopAssets.length > 0) {
          const releaseCount = desktopAssets.reduce((s, a) => s + (a.download_count || 0), 0)
          total += releaseCount
          tracked++
          if (idx === 0) latest = releaseCount
        }
      })
    }
    stats.value = { total, latest, tracked }
  } catch (e) {
    error.value = t.value.error
  } finally {
    loading.value = false
  }
}

onMounted(loadStats)
</script>

<template>
  <div class="download-stats">
    <div class="download-stats__header">{{ t.title }}</div>
    <div v-if="loading" class="download-stats__status">{{ t.loading }}</div>
    <div v-else-if="error" class="download-stats__status download-stats__status--error">{{ error }}</div>
    <div v-else-if="stats" class="download-stats__grid">
      <div class="download-stats__item">
        <div class="download-stats__value">{{ formatNumber(stats.total) }}</div>
        <div class="download-stats__label">{{ t.total }}</div>
      </div>
      <div class="download-stats__item">
        <div class="download-stats__value">{{ formatNumber(stats.latest) }}</div>
        <div class="download-stats__label">{{ t.latest }}</div>
      </div>
      <div class="download-stats__item">
        <div class="download-stats__value">{{ formatNumber(stats.tracked) }}</div>
        <div class="download-stats__label">{{ t.releases }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.download-stats {
  margin: 24px 0 8px;
  padding: 20px 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.download-stats__header {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 16px;
  color: var(--vp-c-text-1);
}

.download-stats__status {
  color: var(--vp-c-text-2);
  font-size: 14px;
  padding: 8px 0;
}

.download-stats__status--error {
  color: var(--vp-c-warning-1);
}

.download-stats__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
}

.download-stats__item {
  text-align: center;
}

.download-stats__value {
  font-size: 28px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--vp-c-brand-1);
  font-variant-numeric: tabular-nums;
}

.download-stats__label {
  margin-top: 4px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>
