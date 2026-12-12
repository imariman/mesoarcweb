export type LocaleCode = "en" | "tr";

export type PageSlug = "index" | "privacy" | "terms" | "support";

export interface LocaleMeta {
  code: LocaleCode;
  shortLabel: string;
  nativeName: string;
  ogLocale: string;
  hasLocalizedScreens: boolean;
}

export interface ShowcaseSlide {
  id: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  screenFile: string;
  screenAlt: string;
  secondaryScreenFile?: string;
  secondaryScreenAlt?: string;
  secondaryToggleLabel?: string;
  primaryToggleLabel?: string;
}

export interface LoopStep {
  number: string;
  title: string;
  body: string;
}

export interface BentoItem {
  icon: "watch" | "health" | "catalog" | "camera" | "widget" | "export";
  eyebrow: string;
  title: string;
  body: string;
  span?: "wide" | "normal";
}

export interface PrivacyPillar {
  icon: "device" | "shield" | "lock" | "eyeOff";
  title: string;
  body: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LegalBlock {
  type: "p" | "ul";
  html?: string;
  items?: string[];
}

export interface LegalSection {
  id: string;
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalPageCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  updatedLabel: string;
  leadHtml: string;
  tocLabel: string;
  sections: LegalSection[];
}

export interface SupportFaq {
  question: string;
  answerHtml: string;
}

export interface SupportPageCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  responseNote: string;
  introHtml: string;
  emailButton: string;
  emailSubject: string;
  emailNotice: string;
  faqTitle: string;
  faqs: SupportFaq[];
  contactTitle: string;
  contactBody: string;
}

export interface SiteCopy {
  meta: {
    title: string;
    description: string;
  };
  a11y: {
    skipToContent: string;
    homeAria: string;
    primaryNavAria: string;
    legalNavAria: string;
    langSwitchAria: string;
    themeToggleToLight: string;
    themeToggleToDark: string;
    menuOpen: string;
    menuClose: string;
  };
  nav: {
    features: string;
    howItWorks: string;
    privacy: string;
    faq: string;
    download: string;
  };
  store: {
    appleSmall: string;
    appleName: string;
    appleComingSoonAria: string;
    appleLiveAria: string;
    googleSmall: string;
    googleName: string;
    googleComingSoonAria: string;
    googleLiveAria: string;
    comingSoon: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    facts: string[];
    calloutLabel: string;
    calloutValue: string;
    calloutMeta: string;
    heroScreenAlt: string;
  };
  metrics: {
    value: string;
    label: string;
  }[];
  philosophy: {
    eyebrow: string;
    statement: string;
    sub: string;
  };
  showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    slides: ShowcaseSlide[];
  };
  loop: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: LoopStep[];
  };
  bento: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: BentoItem[];
  };
  privacySection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: PrivacyPillar[];
    policyLinkLabel: string;
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    free: {
      tag: string;
      title: string;
      price: string;
      caption: string;
      points: string[];
    };
    pro: {
      tag: string;
      title: string;
      price: string;
      caption: string;
      points: string[];
      note: string;
    };
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    moreHelpPrefix: string;
    moreHelpLink: string;
    items: FaqItem[];
  };
  cta: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  footer: {
    tagline: string;
    productHeading: string;
    legalHeading: string;
    backHome: string;
    support: string;
    privacy: string;
    terms: string;
    contact: string;
    disclaimer: string;
    copyright: string;
  };
  legal: {
    privacy: LegalPageCopy;
    terms: LegalPageCopy;
    support: SupportPageCopy;
  };
}
