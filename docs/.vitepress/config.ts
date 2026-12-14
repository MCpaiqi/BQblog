import { defineConfig } from 'vitepress'
import { authorName, teekConfig } from './teekConfig'

// Teek 主题核心配置（Vite 插件、Markdown 扩展等）
export default defineConfig({
  extends: teekConfig,

  lang: 'zh-CN',
  title: `${authorName} 的博客`,
  description: `${authorName} 的个人技术博客，记录折腾、CTF、AI 工具与开发实践`,

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#395ae3' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' }],
  ],

  lastUpdated: true,

  themeConfig: {
    logo: '/avatar.png',
    siteTitle: authorName,
    nav: [
      { text: '首页', link: '/' },
      { text: '文章目录', link: '/guide' },
      {
        text: '探索',
        items: [
          { text: '归档', link: '/archives' },
          { text: '分类', link: '/categories' },
          { text: '标签', link: '/tags' },
          { text: '文章清单', link: '/articleOverview' },
        ],
      },
      { text: '关于我', link: '/about' },
      { text: '赞赏支持', link: '/personal' },
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文章',
            buttonAriaLabel: '搜索文章',
          },
          modal: {
            noResultsText: '未找到相关内容',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    outline: {
      level: [2, 3],
      label: '目录导航',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    lastUpdated: {
      text: '最后更新于',
    },
    darkModeSwitchLabel: '外观主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '文章目录',
    returnToTopLabel: '回到顶部',
  },

  // Node 24 兼容性修复
  vite: {
    ssr: {
      noExternal: ['vitepress', 'vitepress-theme-teek'],
    },
  },
})
