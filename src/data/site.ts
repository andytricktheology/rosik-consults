export const SITE = {
  name: 'ROSIK CONSULTS LIMITED',
  shortName: 'Rosik Consults',
  tagline: "Ghana's Best Debt Collection Agency Based in Nsawam",
  description:
    'Rosik Consults Limited is a leading debt recovery, credit management, corporate training, financial advice, HR & management consulting, accounting, auditing, and legal services firm operating across all 16 regions of Ghana.',
  url: 'https://rosikconsultsltd.com',
  email: 'info@rosikconsultsltd.com',
  phones: [
    { label: '+233 303 963 685', href: 'tel:+233303963685', whatsapp: false },
    { label: '+233 507 789 376', href: 'tel:+233507789376', whatsapp: true, waHref: 'https://wa.me/233507789376' },
    { label: '+233 531 407 369', href: 'tel:+233531407369', whatsapp: true, waHref: 'https://wa.me/233531407369' },
  ],
  address: 'Opposite Ghana Education Service (GES), Nsawam, Eastern Region, Ghana',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1180.0892682373255!2d-0.34887678990159876!3d5.808794886547796!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf0bffa72bcc55%3A0x5f37b6a9aaf50a0a!2sGhana%20Education%20Service%2C%20Nsawam!5e0!3m2!1sen!2sgh!4v1687397484691!5m2!1sen!2sgh',
  logo: '/images/logo-badge.png',
  logoHighRes: '/images/logo.png',
  favicon: '/images/favicon.png',
  socials: [
    { name: 'Twitter', href: '#', icon: 'twitter' },
    { name: 'Facebook', href: '#', icon: 'facebook' },
    { name: 'LinkedIn', href: '#', icon: 'linkedin' },
    { name: 'YouTube', href: '#', icon: 'youtube' },
  ],
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about-us/',
    children: [
      { label: 'Who We Are', href: '/about-us/who-we-are/' },
      { label: 'Our Vision', href: '/about-us/our-vision/' },
      { label: 'Our Mission', href: '/about-us/our-mission/' },
      { label: "Executive Director's Message", href: '/2023/06/21/executive-directors-message-full/' },
    ],
  },
  {
    label: 'Services',
    href: '/services/',
    children: [
      { label: 'Debt Recovery', href: '/services/debt-recovery/' },
      { label: 'Credit Management', href: '/services/credit-management/' },
      { label: 'Corporate Training', href: '/services/corporate-training-2/' },
      { label: 'Financial Advice', href: '/services/financial-advice/' },
      { label: 'HR & Management Consulting', href: '/services/hr-and-management-consulting/' },
      { label: 'Strategic Business Unit', href: '/strategic-business-unit/' },
    ],
  },
  { label: 'Insights', href: '/blog/' },
  { label: 'Videos', href: '/videos/' },
  { label: 'Contact', href: '/contact/' },
];

export const HERO_SLIDES = [
  {
    eyebrow: 'Best in the Business',
    title: 'Best Debt Recovery Company 2025',
    subtitle: 'Rosik Consults Limited — Adjudged Best Debt Recovery Company in 2025 by the Chartered Institute of Credit Management Ghana.',
    image: '/images/hero-1-experts.jpg',
    alt: 'Rosik Consults Limited debt recovery experts',
    ctaLabel: 'Refer a Debt Default',
    ctaHref: '/refer-a-debt/',
    secondaryLabel: 'Our 4-Tier Process',
    secondaryHref: '/services/debt-recovery/',
  },
  {
    eyebrow: 'Recovery Before Payment',
    title: 'No Recovery, No Commission!',
    subtitle: 'We prefinance the recovery process. If we fail, we lose! So, we use all avenues to ensure successful recovery.',
    image: '/images/hero-2-recovery.jpg',
    alt: 'No recovery no commission debt collection',
    ctaLabel: 'Refer a Debt Default',
    ctaHref: '/refer-a-debt/',
    secondaryLabel: 'Key Success Figures',
    secondaryHref: '/2023/06/21/key-figures-success-story-in-ghs/',
  },
  {
    eyebrow: 'No Stress',
    title: 'Leave the Hustle to Our Experts',
    subtitle: 'Stress over recalcitrant debt defaulters can ruin your health. We know how to handle them. Leave that business to our experts — we will take care of things on your behalf.',
    image: '/images/hero-3-nostress.jpg',
    alt: 'Experienced professionals handling corporate recovery',
    ctaLabel: 'Refer a Debt Default',
    ctaHref: '/refer-a-debt/',
    secondaryLabel: 'Talk to Our Team',
    secondaryHref: '/contact/',
  },
  {
    eyebrow: 'Peace of Mind',
    title: 'We Will Recover Your Money on Time',
    subtitle: 'Your peace of mind is important to us. We will recover your money on time to make it last. Refer the case to us as soon as possible!',
    image: '/images/hero-4-peace.webp',
    alt: 'Timely debt recovery restoring peace of mind',
    ctaLabel: 'Refer a Debt Default',
    ctaHref: '/refer-a-debt/',
    secondaryLabel: 'Learn Who We Are',
    secondaryHref: '/about-us/who-we-are/',
  },
  {
    eyebrow: 'No Excuses',
    title: 'No More Excuses',
    subtitle: 'By now you are aware of the numerous excuses people use to avoid paying their debt. Relax! We will recover your investment and restore that smiling face. Just refer the case ASAP.',
    image: '/images/hero-5-noexcuses.jpg',
    alt: 'Restoring cash flow and client confidence',
    ctaLabel: 'Refer a Debt Default',
    ctaHref: '/refer-a-debt/',
    secondaryLabel: 'Explore Services',
    secondaryHref: '/services/',
  },
  {
    eyebrow: 'Share With Us',
    title: 'Share the Details With Us',
    subtitle: "Share the details with us. We'll do the rest — with full transparency and direct payment into your client account.",
    image: '/images/hero-6-share.jpg',
    alt: 'Simple and secure debt referral process',
    ctaLabel: 'Refer a Debt Default',
    ctaHref: '/refer-a-debt/',
    secondaryLabel: 'Read Client Update',
    secondaryHref: '/2026/07/14/debt-defaults-squeeze-businesses/',
  },
  {
    eyebrow: 'Outstanding Performance',
    title: 'Our Expertise Is Unmatched',
    subtitle: 'Our experts understand the legal framework on debt collection. We work within the law to ensure you get positive results.',
    image: '/images/hero-7-performance.jpg',
    alt: 'Legal and administrative expertise in debt recovery',
    ctaLabel: 'Refer a Debt Default',
    ctaHref: '/refer-a-debt/',
    secondaryLabel: 'Court Judgment Guide',
    secondaryHref: '/2025/04/06/1508/',
  },
];

export const KEY_STATS = [
  { value: 98.4, suffix: '%', label: '2022 Recovery Success Rate', detail: 'GH¢210.6M retrieved of GH¢214M outsourced' },
  { value: 94, suffix: '%', label: 'Sustained Recovery Rate', detail: 'Reported in B&FT (July 2026)' },
  { value: 18, suffix: '+', label: 'Dedicated Lawyers', detail: 'Backing administrative & legal recovery' },
  { value: 16, suffix: '', label: 'Regions Covered', detail: 'Nationwide footprint across Ghana' },
];

export const SERVICES = [
  {
    slug: 'debt-recovery',
    title: 'Debt Recovery',
    href: '/services/debt-recovery/',
    icon: 'shield',
    image: '/images/hero-1-experts.jpg',
    badge: 'Flagship Service',
    excerpt:
      'Our prime focus is to assist individuals and companies in retrieving their hard-earned money from their debtors on a "no win, no commission" or "no recovery, no fees" basis.',
    highlight: '4-Tier Recovery Approach',
  },
  {
    slug: 'credit-management',
    title: 'Credit Management',
    href: '/services/credit-management/',
    icon: 'clipboard',
    image: '/images/service-credit.jpg',
    badge: 'Risk Protection',
    excerpt:
      'We specialize in the preparation of credit policy manuals, sales agreements, reviews of credit risk appraisals, credit bureaus, management of exposures, and credit reporting frameworks.',
    highlight: 'Prevent Portfolio Deterioration',
  },
  {
    slug: 'corporate-training',
    title: 'Corporate Training',
    href: '/services/corporate-training-2/',
    icon: 'cap',
    image: '/images/service-training.jpg',
    badge: 'Capacity Building',
    excerpt:
      'Expertise in accounting, corporate governance, credit management, finance, marketing, HR and management consulting, customer service, system improvement, inventory, and taxation.',
    highlight: 'Experienced Facilitators',
  },
  {
    slug: 'financial-advice',
    title: 'Financial Advice',
    href: '/services/financial-advice/',
    icon: 'trend',
    image: '/images/service-finance.jpg',
    badge: 'Wealth & Liquidity',
    excerpt:
      'Investment and financial advice relative to insurance, stocks, bonds, fixed deposits, and treasury bills — guiding individuals and businesses toward sustainable growth.',
    highlight: 'Insurance, Bonds & T-Bills',
  },
  {
    slug: 'hr-management',
    title: 'HR & Management Consulting',
    href: '/services/hr-and-management-consulting/',
    icon: 'users',
    image: '/images/service-hr.jpg',
    badge: 'People & Strategy',
    excerpt:
      'Excellent solutions in Human Capital Architecture, Business Development, and Management Consulting — from HR outsourcing and payroll to RFP proposals and M&E.',
    highlight: '3 Specialized Pillars',
  },
  {
    slug: 'strategic-business-unit',
    title: 'Strategic Business Unit',
    href: '/strategic-business-unit/',
    icon: 'globe',
    image: '/images/post-sbu-chess.webp',
    badge: 'Nationwide Platform',
    excerpt:
      'Integrated delivery across all 16 regions of Ghana uniting Debt Recovery, Accounting, Auditing, Legal Services, Credit Management, Training, Finance, and HR.',
    highlight: 'All 16 Regions of Ghana',
  },
];

export const RECOVERY_TIERS = [
  {
    step: '01',
    title: 'Task Force',
    description: 'Rapid field engagement, tracing, and proactive contact to locate defaulters and establish direct repayment dialogue immediately.',
  },
  {
    step: '02',
    title: 'Administration',
    description: 'Structured negotiation, demand documentation, and settlement schedules — resolving roughly 70% of recoveries swiftly without court intervention.',
  },
  {
    step: '03',
    title: 'Legal',
    description: 'Backed by a team of 18 experienced lawyers compliant with the Borrowers and Lenders Act, 2020 (Act 1052), court action is pursued when required.',
  },
  {
    step: '04',
    title: 'Execution',
    description: 'Enforcing court judgments decisively and transparently, with all recoveries paid directly into the client’s account.',
  },
];

export const BLOG_POSTS = [
  {
    slug: '/2026/07/14/debt-defaults-squeeze-businesses/',
    title: 'Debt defaults squeeze businesses',
    date: 'July 14, 2026',
    category: 'Debt Recovery',
    excerpt:
      'Rising debt defaults are straining cash flow across Ghana. B&FT speaks with CEO Isaac Amo Baning on RCL’s 94% recovery success rate, GH¢800M 2026 target, and Borrowers and Lenders Act compliance.',
    image: '/images/ceo-isaac-amo-baning.jpg',
    imageAlt: 'Isaac Amo Baning, CEO of Rosik Consults Limited',
  },
  {
    slug: '/2026/01/30/the-best-debt-recovery-company-in-ghana/',
    title: 'The Best Debt Recovery Company in Ghana',
    date: 'January 30, 2026',
    category: 'Awards',
    excerpt:
      'Highlights, video showcase, and award certificates celebrating Rosik Consults Limited’s recognition at the 6th Ghana Credit Excellence Awards as Debt Collection Agency of the Year.',
    image: '/images/award-1.png',
    imageAlt: 'Rosik Consults Limited Best Debt Recovery Company in Ghana Award',
  },
  {
    slug: '/2025/04/06/1508/',
    title: 'Enforcing court judgments in Debt Collection in Ghana',
    date: 'April 6, 2025',
    category: 'Debt Recovery',
    excerpt:
      'Access and download our comprehensive legal guide outlining the recognized ways of enforcing court judgments during debt collection in Ghana.',
    image: '/images/post-law-scale.jpg',
    imageAlt: 'Scales of justice representing court judgment enforcement',
  },
  {
    slug: '/2023/06/21/key-figures-success-story-in-ghs/',
    title: 'KEY FIGURES – SUCCESS STORY (IN GHS)',
    date: 'June 21, 2023',
    category: 'Debt Recovery',
    excerpt:
      'In 2022, Rosik Consults Limited retrieved GH¢210,600,000 out of GH¢214,000,000 in outsourced loans and credits — achieving an extraordinary 98.4% success rate.',
    image: '/images/hero-7-performance.jpg',
    imageAlt: 'Key financial figures and recovery success metrics',
  },
  {
    slug: '/2023/06/21/strategic-business-unit/',
    title: 'Strategic Business Unit',
    date: 'June 21, 2023',
    category: 'All Services',
    excerpt:
      'Full overview of our integrated business units across all 16 regions: Debt Recovery, Corporate Training, Credit Management, Auditing, HR, Accounting, Financial Advice, and Legal Services.',
    image: '/images/post-sbu-chess.webp',
    imageAlt: 'Strategic planning session representing RCL business units',
  },
  {
    slug: '/2023/06/21/executive-directors-message-full/',
    title: "EXECUTIVE DIRECTOR'S MESSAGE (Full)",
    date: 'June 21, 2023',
    category: 'Leadership',
    excerpt:
      'A personal message from Executive Director Rosabella Offei on our client-first philosophy, human touch, corporate values, and commitment to transforming businesses.',
    image: '/images/post-ed-message.jpg',
    imageAlt: 'Executive Director message from Rosik Consults Limited',
  },
];

export const CORE_VALUES = [
  'Trust',
  'Care',
  'Innovation',
  'Social Entrepreneurship',
  'Professionalism',
  'Local Emphasis',
  'Improved Performance',
  'Transformation',
  'Pride',
];
