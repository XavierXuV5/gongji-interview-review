import { defineConfig } from 'vitepress'

const sidebar = [
  { text: '备考指南', items: [
    { text: '公基复习地图', link: '/study' },
    { text: '岗位公告与报考核对', link: '/notice' },
    { text: '七天安排与考前复盘', link: '/plan' }
  ] },
  { text: '时政 · 国家与地方', items: [
    { text: '国家会议与年度政策', link: '/national' },
    { text: '广东战略与产业协同', link: '/guangdong' },
    { text: '广州民生与殡葬减免', link: '/guangzhou' }
  ] },
  { text: '法律 · 案例与期限', items: [
    { text: '法理、宪法、刑法与权益', link: '/law' },
    { text: '民法典：物权、合同与继承', link: '/civil' },
    { text: '行政法：处罚、强制与复议', link: '/admin-law' },
    { text: '劳动法与劳动合同', link: '/labor' }
  ] },
  { text: '综合 · 理论与常识', items: [
    { text: '马哲与中国特色社会主义', link: '/theory' },
    { text: '发展规划与经济常识', link: '/policy' },
    { text: '行政管理与职业道德', link: '/management' },
    { text: '公文处理与材料写作', link: '/writing' },
    { text: '党史、人文、科技与地理', link: '/quick' }
  ] },
  { text: '自测 · 原创练习', items: [
    { text: '专题练习四十题', link: '/practice' },
    { text: '综合自测三十六题', link: '/quiz' }
  ] },
  { text: '业务 · 岗位实务', items: [
    { text: '殡葬法规与广州祭扫', link: '/rules' },
    { text: '骨灰寄存服务规范', link: '/standard' },
    { text: '骨灰管护与交接', link: '/care' },
    { text: '安全保障与秩序引导', link: '/safety' }
  ] },
  { text: '面试 · 结构化训练', items: [
    { text: '岗位认知与沟通', link: '/interview' },
    { text: '情境应对与追问', link: '/cases' },
    { text: '整套模拟与自评', link: '/mock' }
  ] }
]

export default defineConfig({
  lang: 'zh-CN',
  title: '福山公墓备考笔记',
  description: '广州市银河烈士陵园管理处普通辅助岗公共基础知识与结构化面试复习资料',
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
    nav: [{ text: '首页', link: '/' }, ...sidebar.map(group => ({
      text: group.text.split(' · ')[0], items: group.items
    }))],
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
    notFound: { title: '页面不存在', quote: '请从首页重新选择复习章节。', linkLabel: '回到首页', linkText: '回到首页' },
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
    footer: { message: '个人复习笔记 · 非招聘单位指定资料' }
  }
})
