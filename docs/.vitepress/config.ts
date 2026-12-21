import { defineConfig, type HeadConfig } from 'vitepress'
import path from 'node:path'

const INDEXABLE = process.env.INDEXABLE !== 'false'
const SITE_URL = 'https://jichangproxy.cc'
const SITE_NAME = '机场代理'

function verifyMeta(envKey: string, name: string): HeadConfig[] {
  const val = process.env[envKey]?.trim()
  return val ? [['meta', { name, content: val }]] : []
}

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: ':title｜机场代理',
  description:
    '机场代理中文使用手册，整理订阅更新、流量重置、服务到期、客户端使用、常见故障、品牌套餐与消费决策方法，提供订阅日历及流量计算工具。',
  cleanUrls: true,
  lastUpdated: false,
  ignoreDeadLinks: [/^\/pagefind\//],
  sitemap: undefined, // 由 postbuild_seo.mjs 生成含真实每页 lastmod 的 sitemap.xml
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/brand/og-default.png` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${SITE_URL}/brand/og-default.png` }],
    ['meta', { name: 'theme-color', content: '#125742' }],
    ...verifyMeta('SITE_VERIFY_GOOGLE', 'google-site-verification'),
    ...verifyMeta('SITE_VERIFY_BING', 'msvalidate.01'),
    ...verifyMeta('SITE_VERIFY_BAIDU', 'baidu-site-verification'),
    ...verifyMeta('SITE_VERIFY_SHENMA', 'shenma-site-verification'),
  ],
  transformHead({ pageData }) {
    const head: HeadConfig[] = []
    const is404 = pageData.relativePath === '404.md'
    const isNoindex = is404 || pageData.frontmatter.noindex === true || !INDEXABLE
    head.push([
      'meta',
      {
        name: 'robots',
        content: isNoindex ? 'noindex,nofollow' : 'index,follow',
      },
    ])

    let rel = pageData.relativePath.replace(/\.md$/, '')
    if (rel === 'index') rel = ''
    else if (rel.endsWith('/index')) rel = rel.slice(0, -5)
    else if (!is404) rel = rel + '/'

    const canonical = is404 ? `${SITE_URL}/404.html` : `${SITE_URL}/${rel}`
    if (!is404) {
      head.push(['link', { rel: 'canonical', href: canonical }])
      head.push(['meta', { property: 'og:url', content: canonical }])
    }

    const pageTitle = pageData.frontmatter.seoTitle || pageData.title || SITE_NAME
    const pageDesc =
      pageData.frontmatter.description ||
      pageData.description ||
      '机场代理中文使用手册与订阅管理中心。'
    head.push(['meta', { property: 'og:title', content: pageTitle }])
    head.push(['meta', { property: 'og:description', content: pageDesc }])

    // 基础语义化 JSON-LD（不含虚构评分/评论/价格 Offer）
    const schemaType = pageData.frontmatter.schemaType || (rel === '' ? 'WebSite' : 'TechArticle')
    const graph: Record<string, any>[] = [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: 'JICHANG PROXY',
        url: SITE_URL,
        sameAs: ['https://t.me/XXFF555333'],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: 'zh-CN',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ]

    if (!is404 && rel !== '') {
      graph.push({
        '@type': schemaType,
        '@id': `${canonical}#primary`,
        headline: pageTitle,
        name: pageTitle,
        description: pageDesc,
        url: canonical,
        inLanguage: 'zh-CN',
        dateModified: String(pageData.frontmatter.dateModified || '2026-12-21').slice(0, 10),
        publisher: { '@id': `${SITE_URL}/#organization` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
      })

      const sectionLabels: Record<string, string> = {
        guide: '使用手册',
        troubleshooting: '问题排查',
        clients: '客户端知识库',
        brands: '品牌档案',
        plans: '套餐规则',
        compare: '客观比较',
        recommendations: '场景推荐',
        tools: '实用工具',
        research: '研究报告',
        knowledge: '技术百科',
        scenarios: '使用场景',
        risk: '风险提示',
        methodology: '研究方法',
        evidence: '证据说明',
        changelog: '更新日志',
        about: '关于本站',
        privacy: '隐私说明',
        terms: '使用条款',
        disclosure: '商业说明',
        sitemap: '网站地图',
      }
      const segments = rel.replace(/\/$/, '').split('/').filter(Boolean)
      const crumbItems: Record<string, any>[] = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` },
      ]
      let accPath = ''
      segments.forEach((seg, idx) => {
        accPath += `/${seg}`
        const isLast = idx === segments.length - 1
        const name = isLast
          ? String(pageData.frontmatter.title || pageTitle).split('｜')[0].split('：')[0]
          : sectionLabels[seg] || seg
        crumbItems.push({
          '@type': 'ListItem',
          position: idx + 2,
          name,
          item: `${SITE_URL}${accPath}/`,
        })
      })
      graph.push({
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: crumbItems,
      })
    }

    // 同步 FAQPage JSON-LD（仅当页面 frontmatter 提供与正文 <h3> 逐字一致的 faq 数组时）
    const faqs = pageData.frontmatter.faq
    if (Array.isArray(faqs) && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((item: { q: string; a: string }) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      })
    }

    head.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
    ])

    return head
  },
  markdown: {
    headers: {
      level: [2, 3],
    },
    config(md) {
      const defaultRender =
        md.renderer.rules.link_open ||
        ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))
      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const hrefIndex = tokens[idx].attrIndex('href')
        if (hrefIndex >= 0) {
          const href = tokens[idx].attrs?.[hrefIndex][1] || ''
          if (/^https?:\/\//.test(href) && !href.startsWith(SITE_URL)) {
            tokens[idx].attrSet('target', '_blank')
            const existingRel = tokens[idx].attrGet('rel') || ''
            if (!existingRel.includes('nofollow')) {
              tokens[idx].attrSet('rel', 'noopener noreferrer')
            }
          }
        }
        return defaultRender(tokens, idx, options, env, self)
      }
    },
  },
  vite: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '../../src'),
      },
    },
  },
})
