import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'RxJS Visual Grammar',
  description: 'A visual language for understanding the RxJS Machinery',
  lang: 'en-US',
  base: '/rxjs-visual-grammar/',
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Grammar', link: '/grammar/vocabulary' },
      { text: 'Blueprints', link: 'https://netxpert.ch/rxjs-blueprints/' },
      { text: 'Portfolio', link: 'https://netxpert.ch/' },
    ],
    sidebar: [
      { text: 'Visual Grammar', items: [{"text":"Visual Vocabulary","link":"/grammar/vocabulary"},{"text":"Static and Dynamic Combinators","link":"/grammar/combinators"},{"text":"Visual Syntax","link":"/grammar/syntax"},{"text":"Visual Semantics","link":"/grammar/semantics"},{"text":"Visual Expressions","link":"/grammar/expressions"},{"text":"Grammar and Algebra","link":"/grammar/algebra"}] },
      { text: 'Reference', items: [
        { text: 'Specification', link: '/specification' },
        { text: 'Contributors', link: '/contributors' },
      ] },
    ],
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/hansschenker/rxjs-visual-grammar' }],
    editLink: { pattern: 'https://github.com/hansschenker/rxjs-visual-grammar/edit/main/docs/:path', text: 'Improve this page on GitHub' },
    footer: {
      message: 'Created with the help of ChatGPT (OpenAI GPT-6.2).',
      copyright: 'RxJS Visual Grammar · Hans Schenker · 2026',
    },
  },
})
