/**
 * file: zh-CN.ts
 * description: 简体中文词条表 — YYC³ SaaS 智能建站工作台全部界面文案
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [i18n],[locale],[content]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 默认显示语种（简体中文）的全部界面词条。
 *
 * details:
 * - 命名空间按界面区域划分：common / header / sidebar / industries / colorThemes / pages / features / preview / industryContent / configuration / timeline / pricing / stats / a11y
 * - 所有键与 en-US.ts 严格一一对应，键数必须相等
 * - 插值占位符使用 {name} 形式，两语种占位符必须一致
 *
 * dependencies: 无
 * exports: default 词条对象
 * notes: 键名使用 camelCase，值必须为单行字符串字面量，便于静态校验。
 */

const zhCN = {
  common: {
    brand: 'YYC³',
    productName: '智能建站工作台',
    pro: 'PRO',
    language: '界面语言',
    zhLabel: '中文',
    enLabel: 'EN',
    switchToZh: '切换为中文',
    switchToEn: '切换为英文',
  },
  header: {
    resetConfig: '重置配置',
    searchPlaceholder: '搜索模板、客户...',
    searchShortcut: '⌘K',
    notifications: '通知',
    settings: '设置',
    userMenu: '账户菜单',
    userName: 'Arjun Kumar',
    userRole: '机构专业版',
  },
  sidebar: {
    close: '关闭配置面板',
    industry: '行业',
    template: '模板',
    colorTheme: '配色主题',
    pages: '页面',
    features: '功能',
    activeProjects: '14 个进行中项目',
    activeProjectsAria: '查看 14 个进行中项目',
  },
  industries: {
    doctor: '医生',
    homeopathy: '顺势疗法',
    school: '学校',
    hotel: '酒店',
    realEstate: '房地产',
    restaurant: '餐厅',
  },
  colorThemes: {
    blue: '海洋蓝',
    green: '翡翠绿',
    blackGold: '黑金',
    purple: '皇家紫',
    custom: '自定义品牌',
  },
  pages: {
    home: '首页',
    about: '关于我们',
    services: '服务',
    blog: '博客',
    gallery: '案例画廊',
    contact: '联系我们',
  },
  features: {
    whatsapp: 'WhatsApp 集成',
    appointment: '预约系统',
    payment: '支付网关',
    liveChat: '在线客服',
    chatbot: '智能问答机器人',
    seo: '搜索引擎优化',
    aeo: '答案引擎优化',
  },
  preview: {
    desktop: '桌面端',
    mobile: '移动端',
    previewModeGroup: '预览设备模式',
    livePreview: '实时预览',
    generateProposal: '生成方案',
    downloadPdf: '下载 PDF',
    sendQuotation: '发送报价',
    startProject: '启动项目',
    addressBar: '预览地址',
    siteName: '{industry}Pro',
    realEstateSiteName: 'LuxeRealty',
    navBookAppointment: '预约挂号',
    navBookNow: '立即预订',
    navReserveTable: '预订餐位',
    navGetStarted: '立即开始',
    heroBookConsultation: '预约咨询',
    heroLearnMore: '了解更多',
    featureSupport: '全天候支持',
    featureExperts: '值得信赖的专家',
    featureRated: '高评分口碑',
    ctaTitle: '准备好开始了吗？立即联系我们。',
    ctaButton: '联系我们',
    domainSuffix: 'yyc3.app',
  },
  industryContent: {
    doctor: {
      headline: '值得信赖的专业医疗',
      sub: '为全家提供有温度的医疗服务',
    },
    homeopathy: {
      headline: '自然疗愈，长久健康',
      sub: '身心兼顾的整体顺势疗法',
    },
    school: {
      headline: '启迪心智，塑造未来',
      sub: '自 2001 年以来的卓越教育',
    },
    hotel: {
      headline: '奢华与舒适在此相遇',
      sub: '城市中心的难忘入住体验',
    },
    realEstate: {
      headline: '找到理想中的家',
      sub: '黄金地段的优质房源',
    },
    restaurant: {
      headline: '开启一场味蕾之旅',
      sub: '从农场到餐桌的用心风味',
    },
  },
  configuration: {
    title: '已选配置',
    summary: '{pages} 个页面 · {features} 项功能',
  },
  timeline: {
    title: '项目周期',
    design: '设计与原型',
    development: '开发实现',
    contentSeo: '内容与 SEO 配置',
    testing: '测试与上线',
    estimatedDelivery: '预计交付',
    days: '{days} 天',
    daysShort: '{days}天',
  },
  pricing: {
    title: '套餐报价',
    badge: '定制报价',
    baseWebsite: '基础网站（{pages} 个页面）',
    total: '总计',
    deposit: '定金（50%）',
    approxUsd: '≈ ${amount} USD',
    tierStarter: '入门版',
    tierPro: '专业版',
    tierEnterprise: '企业版',
    startProject: '启动本项目',
    sendToClient: '发送给客户',
  },
  stats: {
    projectsDone: '已完成项目',
    avgRating: '平均评分',
    clients: '客户数',
    thisMonth: '本月营收',
    projectsValue: '142',
    ratingValue: '4.9★',
    clientsValue: '68',
    monthValue: '₹3.2L',
  },
  proposal: {
    documentTitle: '网站搭建方案与报价单',
    generatedAt: '生成时间',
    industry: '行业',
    template: '模板',
    theme: '配色主题',
    pages: '页面',
    features: '功能',
    basePrice: '基础网站',
    total: '总计',
    tier: '套餐档位',
    timeline: '项目周期',
    estimatedDelivery: '预计交付',
    closing: '本报价基于当前配置自动生成，最终价格以双方确认后的合同为准。',
    emailSubject: 'YYC³ 网站搭建方案与报价',
    dialogTitle: '方案与报价单',
    dialogDescription: '根据当前配置生成的方案摘要，可打印为 PDF、复制或通过邮件发送。',
    printHint: '在浏览器打印对话框中选择「另存为 PDF」即可下载。',
    copyAction: '复制报价文本',
    copied: '已复制到剪贴板',
    copyFailed: '复制失败，请手动选择文本复制',
    emailAction: '通过邮件发送',
    printAction: '打印 / 另存为 PDF',
    close: '关闭',
    projectStarted: '项目已标记为启动（本地演示状态）',
    startedButton: '项目已启动',
    deposit: '定金（50%）',
    copyLinkAction: '复制分享链接',
    linkCopied: '分享链接已复制',
    linkCopyFailed: '复制链接失败，请手动复制地址栏链接',
  },
  currency: {
    label: '报价币种',
    INR: 'INR 印度卢比',
    USD: 'USD 美元',
    EUR: 'EUR 欧元',
    CNY: 'CNY 人民币',
  },
  a11y: {
    skipToMain: '跳到主内容',
    toggleSidebar: '打开配置面板',
    collapseSection: '折叠分组：{name}',
    expandSection: '展开分组：{name}',
    selectIndustry: '选择行业：{name}',
    selectTemplate: '选择模板：{name}',
    selectTheme: '选择配色主题：{name}',
    togglePage: '切换页面：{name}',
    toggleFeature: '切换功能：{name}',
  },
};

export default zhCN;
