import { defineConfig } from 'vitepress'

const sidebar = [
  { text: '导览', items: [
    { text: '公共基础知识地图', link: '/study' },
    { text: '七天梳理与复盘', link: '/plan' }
  ] },
  { text: '第一部分 · 政治', items: [
    { text: '政治：马哲、毛概、中特与党史', link: '/politics' }
  ] },
  { text: '第二部分 · 公文', items: [
    { text: '公文：概述、文种、格式与处理', link: '/writing' }
  ] },
  { text: '第三部分 · 历史人文', items: [
    { text: '中国古代史与近现代史', link: '/history' },
    { text: '人文常识：思想、史学、文学与民俗', link: '/humanities' }
  ] },
  { text: '第四部分 · 经济管理', items: [
    { text: '经济：政经、市场经济、微观与宏观', link: '/economy' },
    { text: '管理：管理学、行政管理与公共管理', link: '/management' }
  ] },
  { text: '第五部分 · 地理科技', items: [
    { text: '地理：常见天体、地球概述与中国地理', link: '/geography' },
    { text: '科技：理化、人体能源与大国重器', link: '/technology' }
  ] },
  { text: '第六部分 · 法律', items: [
    { text: '第一章 宪法（含法理基础）', link: '/constitution' },
    { text: '第二章 刑法（含修十一重点）', link: '/criminal' },
    { text: '第三章 民法（民法典七编）', link: '/civil' },
    { text: '第四章 行政法（含新行政复议法）', link: '/admin-law' },
    { text: '补充：劳动法与劳动合同', link: '/labor' }
  ] },
  { text: '时政热点', items: [
    { text: '国家时政：重要会议与年度政策', link: '/national' },
    { text: '地方时政：广东战略与产业协同', link: '/guangdong' },
    { text: '地方时政：广州民生与治理机制', link: '/guangzhou' }
  ] },
  { text: '基层治理与实务（补充）', items: [
    { text: '基层社会治理：综治、调解与信访', link: '/governance' },
    { text: '应急处置、实务写作与办公常识', link: '/emergency-office' }
  ] },
  { text: '原创自测', items: [
    { text: '专题互动练习四十题', link: '/practice' },
    { text: '综合单选三十六题', link: '/quiz' }
  ] }
]

export default defineConfig({
  lang: 'zh-CN',
  title: '公共基础知识',
  description: '公共基础知识系统梳理与自测笔记：按政治、公文、历史人文、经济管理、地理科技、法律六大部分编排，保留时政热点与原创练习',
  appearance: true,
  // 默认主题中尚未提供翻译选项的无障碍标签。
  markdown: {
    config(md) {
      md.core.ruler.push('zh-anchors', state => {
        for (const block of state.tokens) {
          for (const token of block.children ?? []) {
            if (token.attrGet('class') === 'header-anchor') {
              const label = token.attrGet('aria-label')
              if (label) token.attrSet('aria-label', label.replace('Permalink to ', '链接到'))
            }
          }
        }
      })
    }
  },
  vite: {
    plugins: [{
      name: 'zh-theme-labels',
      enforce: 'pre',
      transform(code, id) {
        if (!id.includes('/theme-default/components/') || !id.endsWith('.vue')) return
        return code.replace('Sidebar Navigation', '章节导航')
          .replace('>Pager<', '>文章翻页<')
          .replace('toggle section', '展开或收起章节')
          .replace('Loading search results', '正在加载搜索结果')
          .replace('>esc</kbd>', '>退出键</kbd>')
      }
    }]
  },
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '导览', items: sidebar[0].items },
      { text: '政治与公文', items: [...sidebar[1].items, ...sidebar[2].items] },
      { text: '文史经管', items: [...sidebar[3].items, ...sidebar[4].items] },
      { text: '地理科技', items: sidebar[5].items },
      { text: '法律专题', items: sidebar[6].items },
      { text: '时政与治理', items: [...sidebar[7].items, ...sidebar[8].items] },
      { text: '原创自测', items: sidebar[9].items }
    ],
    sidebar,
    outline: { label: '本页目录', level: 2 },
    docFooter: { prev: '上一篇', next: '下一篇' },
    sidebarMenuLabel: '章节目录',
    returnToTopLabel: '返回顶部',
    darkModeSwitchLabel: '外观',
    darkModeSwitchTitle: '切换到深色模式',
    lightModeSwitchTitle: '切换到浅色模式',
    skipToContentLabel: '跳到正文',
    navMenuLabel: '主导航',
    mobileMenuLabel: '菜单',
    extraMenuLabel: '更多选项',
    notFound: { title: '页面不存在', quote: '请从首页重新选择学习章节。', linkLabel: '回到首页', linkText: '回到首页' },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索笔记', buttonAriaLabel: '搜索笔记' },
          modal: {
            displayDetails: '显示摘要', resetButtonTitle: '清空', backButtonTitle: '返回',
            noResultsText: '没有找到相关内容',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭',
              selectKeyAriaLabel: '回车键', navigateUpKeyAriaLabel: '上键',
              navigateDownKeyAriaLabel: '下键', closeKeyAriaLabel: '退出键' }
          }
        }
      }
    },
    footer: { message: '公共基础知识个人学习笔记 · 仅供复习参考' }
  }
})
