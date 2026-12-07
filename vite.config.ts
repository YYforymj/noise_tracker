import { defineConfig, loadEnv, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'

function pvuvAnalytics(mode: string): Plugin {
  const env = loadEnv(mode, process.cwd(), 'PVUV_')
  const siteId = env.PVUV_SITE_ID?.trim()
  const scriptUrl = env.PVUV_SCRIPT_URL?.trim()
  const apiUrl = env.PVUV_API_URL?.trim()

  if (siteId && (!scriptUrl || !apiUrl)) {
    throw new Error('PVUV_SCRIPT_URL and PVUV_API_URL are required when PVUV_SITE_ID is set')
  }

  return {
    name: 'pvuv-analytics',
    transformIndexHtml() {
      if (!siteId) return []

      return [{
        tag: 'script',
        attrs: {
          defer: true,
          src: scriptUrl,
          'data-site': siteId,
          'data-api': apiUrl,
        },
        injectTo: 'head',
      }]
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [vue(), pvuvAnalytics(mode)],
}))
