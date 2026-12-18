/**
 * file: en-US.ts
 * description: English locale table — mirrors zh-CN.ts key structure exactly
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
 * brief: English translation table for the YYC³ SaaS Website Builder Dashboard.
 *
 * details:
 * - Namespace layout mirrors zh-CN.ts one-to-one; key counts must stay equal
 * - Placeholders use {name} syntax and must match the Chinese counterparts
 *
 * dependencies: none
 * exports: default locale object
 * notes: Keep key parity with zh-CN.ts when adding entries.
 */

const enUS = {
  common: {
    brand: 'YYC³',
    productName: 'Website Builder',
    pro: 'PRO',
    language: 'Language',
    zhLabel: '中文',
    enLabel: 'EN',
    switchToZh: 'Switch to Chinese',
    switchToEn: 'Switch to English',
  },
  header: {
    resetConfig: 'Reset configuration',
    searchPlaceholder: 'Search templates, clients...',
    searchShortcut: '⌘K',
    notifications: 'Notifications',
    settings: 'Settings',
    userMenu: 'Account menu',
    userName: 'Arjun Kumar',
    userRole: 'Agency Pro',
  },
  sidebar: {
    close: 'Close configuration panel',
    industry: 'Industry',
    template: 'Template',
    colorTheme: 'Color Theme',
    pages: 'Pages',
    features: 'Features',
    activeProjects: '14 active projects',
    activeProjectsAria: 'View 14 active projects',
  },
  industries: {
    doctor: 'Doctor',
    homeopathy: 'Homeopathy',
    school: 'School',
    hotel: 'Hotel',
    realEstate: 'Real Estate',
    restaurant: 'Restaurant',
  },
  colorThemes: {
    blue: 'Ocean Blue',
    green: 'Emerald',
    blackGold: 'Black Gold',
    purple: 'Royal Purple',
    custom: 'Custom Brand',
  },
  pages: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    blog: 'Blog',
    gallery: 'Gallery',
    contact: 'Contact',
  },
  features: {
    whatsapp: 'WhatsApp Integration',
    appointment: 'Appointment Booking',
    payment: 'Payment Gateway',
    liveChat: 'Live Chat',
    chatbot: 'Chatbot',
    seo: 'SEO',
    aeo: 'AEO',
  },
  preview: {
    desktop: 'Desktop',
    mobile: 'Mobile',
    previewModeGroup: 'Preview device mode',
    livePreview: 'Live Preview',
    generateProposal: 'Generate Proposal',
    downloadPdf: 'Download PDF',
    sendQuotation: 'Send Quotation',
    startProject: 'Start Project',
    addressBar: 'Preview address',
    siteName: '{industry}Pro',
    realEstateSiteName: 'LuxeRealty',
    navBookAppointment: 'Book Appointment',
    navBookNow: 'Book Now',
    navReserveTable: 'Reserve Table',
    navGetStarted: 'Get Started',
    heroBookConsultation: 'Book Consultation',
    heroLearnMore: 'Learn More',
    featureSupport: '24/7 Support',
    featureExperts: 'Trusted Experts',
    featureRated: 'Top Rated',
    ctaTitle: 'Ready to get started? Connect with us today.',
    ctaButton: 'Contact Us',
    domainSuffix: 'yyc3.app',
  },
  industryContent: {
    doctor: {
      headline: 'Expert Healthcare You Can Trust',
      sub: 'Compassionate care for your whole family',
    },
    homeopathy: {
      headline: 'Natural Healing, Lasting Wellness',
      sub: 'Holistic homeopathic treatments for mind & body',
    },
    school: {
      headline: 'Nurturing Minds, Shaping Futures',
      sub: 'Excellence in education since 2001',
    },
    hotel: {
      headline: 'Where Luxury Meets Comfort',
      sub: 'An unforgettable stay in the heart of the city',
    },
    realEstate: {
      headline: 'Find Your Dream Home',
      sub: 'Premium properties in prime locations',
    },
    restaurant: {
      headline: 'A Culinary Journey Awaits',
      sub: 'Farm-to-table dining with soulful flavors',
    },
  },
  configuration: {
    title: 'Selected Configuration',
    summary: '{pages} pages · {features} features',
  },
  timeline: {
    title: 'Project Timeline',
    design: 'Design & Prototyping',
    development: 'Development',
    contentSeo: 'Content & SEO Setup',
    testing: 'Testing & Launch',
    estimatedDelivery: 'Estimated Delivery',
    days: '{days} days',
    daysShort: '{days}d',
  },
  pricing: {
    title: 'Package Pricing',
    badge: 'Custom Quote',
    baseWebsite: 'Base website ({pages} pages)',
    total: 'Total',
    deposit: 'Deposit (50%)',
    approxUsd: '≈ ${amount} USD',
    tierStarter: 'Starter',
    tierPro: 'Pro',
    tierEnterprise: 'Enterprise',
    startProject: 'Start This Project',
    sendToClient: 'Send to Client',
  },
  stats: {
    projectsDone: 'Projects Done',
    avgRating: 'Avg. Rating',
    clients: 'Clients',
    thisMonth: 'This Month',
    projectsValue: '142',
    ratingValue: '4.9★',
    clientsValue: '68',
    monthValue: '₹3.2L',
  },
  proposal: {
    documentTitle: 'Website Proposal & Quotation',
    generatedAt: 'Generated at',
    industry: 'Industry',
    template: 'Template',
    theme: 'Color theme',
    pages: 'Pages',
    features: 'Features',
    basePrice: 'Base website',
    total: 'Total',
    tier: 'Package tier',
    timeline: 'Project timeline',
    estimatedDelivery: 'Estimated delivery',
    closing: 'This quotation is generated from the current configuration; final pricing is subject to a signed agreement.',
    emailSubject: 'YYC³ Website Proposal & Quotation',
    dialogTitle: 'Proposal & Quotation',
    dialogDescription: 'Proposal summary generated from the current configuration. Print as PDF, copy, or send by email.',
    printHint: 'Choose "Save as PDF" in the browser print dialog to download.',
    copyAction: 'Copy Quotation',
    copied: 'Copied to clipboard',
    copyFailed: 'Copy failed — please select and copy manually',
    emailAction: 'Send via Email',
    printAction: 'Print / Save as PDF',
    close: 'Close',
    projectStarted: 'Project marked as started (local demo state)',
    startedButton: 'Project Started',
    deposit: 'Deposit (50%)',
    copyLinkAction: 'Copy share link',
    linkCopied: 'Share link copied',
    linkCopyFailed: 'Copy failed — please copy the address bar link manually',
  },
  currency: {
    label: 'Quote currency',
    INR: 'INR Indian Rupee',
    USD: 'USD US Dollar',
    EUR: 'EUR Euro',
    CNY: 'CNY Chinese Yuan',
  },
  a11y: {
    skipToMain: 'Skip to main content',
    toggleSidebar: 'Open configuration panel',
    collapseSection: 'Collapse section: {name}',
    expandSection: 'Expand section: {name}',
    selectIndustry: 'Select industry: {name}',
    selectTemplate: 'Select template: {name}',
    selectTheme: 'Select color theme: {name}',
    togglePage: 'Toggle page: {name}',
    toggleFeature: 'Toggle feature: {name}',
  },
};

export default enUS;
