module.exports = {
  title: 'Sami Mirza Asaad',
  description: 'Front-End Web Developer Portfolio',
  base: '/',
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
    ['meta', { name: 'description', content: 'Sami Mirza Asaad - Front-End Web Developer Portfolio. Passionate Software Engineering student specializing in HTML, CSS, and JavaScript.' }],
    ['meta', { name: 'keywords', content: 'Sami Mirza, Sami Mirza Asaad, Front-End Developer, Web Developer, Portfolio, Erbil' }],
    ['meta', { name: 'author', content: 'Sami Mirza Asaad' }]
  ],
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Projects', link: '/projects' },
      { text: 'Contact', link: '/contact' }
    ],
    logo: null,
    navbar: true,
    sidebar: false,
    smoothScroll: true
  },
  markdown: {
    lineNumbers: false
  }
}