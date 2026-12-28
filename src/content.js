/**
 * EDIT HERE FIRST. Personal content is separate from markup and behavior.
 * Resume content is adapted from Liz's supplied CV (November 2026).
 * Run `npm run build` after editing. No dependencies need to be installed.
 */
import { basePath } from './paths.js';
import { systems, projects } from './showcase.js';

export const site = {
  lang: 'en',
  locale: 'en',
  title: 'Lizabeth Li · AI Architect & Product Builder',
  shareTitle: 'Lizabeth Li — AI Architect & Product Builder | Open Source & Writing',
  description: 'Lizabeth Li, AI Systems Architect & Technical Lead. Experience in large-scale payment graphs, risk intelligence, enterprise agents and agent harnesses.',
  origin: 'https://lizabethli.github.io',
  basePath,
  profile: {
    name: 'Lizabeth Li',
    handle: 'liz',
    email: 'lqiongzhu@126.com',
    avatar: '/assets/liz-cat-avatar.jpg',
    initials: 'LL',
    availability: 'AI Systems Architect & Technical Lead',
    shortAvailability: 'Shanghai, China',
    intro: [
      'Hi, I’m Lizabeth. I build enterprise AI systems, with a focus on agent harnesses. Here I share the decisions behind that work—how agents use tools, work within permissions, and get evaluated—as well as what I learn from putting systems into production.',
      'I’ve worked on large-scale consumer platforms and enterprise AI products built from scratch. I’m curious about which engineering lessons carry across those settings, and how new research might change the way we build. Agent infrastructure is another area I’m exploring.',
      'You’ll find engineering notes, thoughts on papers and open-source projects, and tools I build for my own needs. I also enjoy exchanging ideas with researchers and engineers through Research AI+. Alongside the technical writing, I share community stories, travel, and glimpses of everyday life.',
    ].join('\n\n'),
  },
  navigation: [
    { id: 'resume', label: 'Resume' },
    { id: 'systems', label: 'Work' },
    { id: 'writing', label: 'Writing' },
    { id: 'projects', label: 'Open source' },
    { id: 'life', label: 'Life' },
  ],
  // Optional template components remain reusable. Add verified data to enable.
  stats: [],
  activity: {
    enabled: false,
    label: '// ACTIVITY', title: 'Contributions', legend: 'Less ░▒▓█ More',
    seed: 7, // Illustrative only; connect real data before displaying as activity.
    weeks: { desktop: 52, tablet: 36, mobile: 22 },
  },
  resume: {
    label: '// RESUME',
    title: 'AI Engineering & Technical Leadership',
    summary: 'I lead the design and delivery of enterprise LLM applications and agent systems, with hands-on responsibility for architecture, core development, evaluation, and production operations. My work builds on nearly a decade of AI/ML experience across industry settings. Earlier at Tencent’s WeChat Pay, I developed and deployed large-scale production ML systems for payment risk, including graph-based risk intelligence.',
    work: [
      {
        period: 'Nov 2023 — Present', location: 'Shanghai, China',
        role: 'Data Science Manager / Product Owner', company: 'MSD China',
        team: 'Advanced Analytics',
        summary: 'Lead two enterprise GenAI initiatives from the ground up: a natural-language business analysis assistant and a RAG / Elasticsearch intelligent search platform.',
        highlights: [
          'Own requirements, technical roadmaps, architecture, evaluation and release decisions, with hands-on development across retrieval, orchestration, backend services and user-facing applications.',
          'Embedded RAG-based insight discovery into a recurring leadership workflow, reducing insight synthesis and report preparation from approximately two weeks to one day.',
          'Established an LLM evaluation and release-quality framework covering retrieval, answer relevance, hallucination risk, structured outputs and end-to-end task completion, informed by human review and business feedback.',
          'Coordinate up to four internal and external contributors, partnering with business, IT, compliance, analytics and global stakeholders on delivery and production quality.',
        ],
        stack: ['GenAI', 'RAG', 'Elasticsearch', 'LLM evaluation'],
      },
      {
        period: 'Apr 2022 — Nov 2023', location: 'Shanghai, China',
        role: 'Senior Data Scientist', company: 'PwC Information Technologies',
        team: 'AI & Data Analytics · Technology subsidiary of PwC US',
        summary: 'Technically led enterprise LLM / RAG question-answering and knowledge-retrieval solutions for domain-specific business workflows.',
        highlights: [
          'Designed retrieval applications with LangChain and vector databases while mentoring junior data scientists across China and India.',
          'Built document intelligence for major US pharmaceutical clients, automating clinical-trial document workflows with BERT-based named entity recognition and relation extraction; deployed on AWS and Docker.',
          'Designed production ML architectures for anomaly detection and predictive modeling, translating client requirements into model designs, implementation roadmaps and enterprise delivery.',
        ],
        stack: ['LangChain', 'Vector databases', 'BERT', 'AWS', 'Docker'],
      },
      {
        period: 'Dec 2019 — Mar 2021', location: 'Shenzhen, China',
        role: 'Algorithm Engineer', company: 'Tencent',
        team: 'Risk Management and Analytics Center',
        summary: 'Owned risk-intelligence ML systems serving more than one billion WeChat Pay users.',
        highlights: [
          'Applied social network analysis, graph deep learning, NLP and predictive modeling to identify high-risk behaviors across payment scenarios.',
          'Delivered end-to-end ML solutions for overseas payment products, from data and feature engineering to risk strategies, deployment automation and business applications.',
          'Improved human-in-the-loop review products with model-driven risk detection and case prioritization, increasing operational efficiency by 50%.',
        ],
        stack: ['Graph ML', 'NLP', 'Risk intelligence', 'Human-in-the-loop'],
      },
      {
        period: 'Apr 2017 — Nov 2019', location: 'Shanghai, China',
        role: 'Data Scientist', company: 'Agricultural Bank of China',
        team: 'Data Science',
        summary: 'Built customer-targeting and predictive models that identified 150 million prospects and contributed to seven million new customer acquisitions.',
        highlights: [
          'Developed credit evaluation scorecards, fraud detection strategies and executive reporting systems, combining statistical modeling and business analytics across banking products.',
        ],
        stack: ['Statistical modeling', 'Predictive analytics', 'Credit risk'],
      },
    ],
    education: [
      {
        period: 'Sep 2014 — Jul 2016', location: 'Uppsala, Sweden',
        degree: 'M.Sc. in Statistics', institution: 'Uppsala University',
        summary: 'Full scholarship recipient: CSC Scholarship and Uppsala Global Merit Scholarship.',
      },
      {
        period: 'Sep 2010 — Jul 2014', location: 'Beijing, China',
        degree: 'Bachelor of Economics in Statistics', institution: 'Central University of Finance and Economics',
        summary: 'Excellent Student; Second-Class All-Round Development Scholarship recipient.',
      },
    ],
    engagement: 'Active in Research AI+ and RTE. I publish research-informed technology writing as Liz’s AI Iced Americano, and participate as an invited industry panelist and AI hackathon judge.',
  },
  writing: {
    label: '// WRITING', title: 'Writing highlights.',
    description: 'Selected writing on AI research, Agent engineering and building products.',
    // Pin homepage highlights in this order. The full archive keeps date order.
    featuredSlugs: [
      'research-scaling-to-rsi',
      'google-ai-year-in-review',
      'agentic-web-cooperation',
      'openclaw-mac-mini-infrastructure',
    ],
    homeLimit: 4, // Fallback when featuredSlugs is empty.
    // Build loads Markdown from content/posts/ and metadata from content/posts.json.
    // publishedAt uses YYYY-MM-DD; null stays visibly undated and sorts last.
    items: [],
  },
  systems,
  projects,
  skills: {
    label: '// SKILLS', title: 'Technical skills',
    groups: [
      { name: 'GenAI & Retrieval', items: ['Agentic AI', 'RAG & hybrid retrieval', 'Intelligent search', 'Elasticsearch', 'Harness engineering', 'LLM evaluation', 'Human-in-the-loop AI'] },
      { name: 'Machine Learning', items: ['NLP', 'Knowledge graphs', 'Graph ML', 'Deep learning', 'Recommendation systems', 'Predictive modeling'] },
      { name: 'Engineering', items: ['Python', 'SQL', 'PySpark', 'FastAPI', 'Next.js', 'Docker', 'AWS', 'CI/CD', 'LangChain', 'Vector databases'] },
      { name: 'Technical Leadership', items: ['AI/ML architecture', 'Technical roadmaps', 'AI product strategy', 'Release quality', 'Cross-functional delivery', 'Matrix leadership', 'Stakeholder management'] },
    ],
  },
  contact: {
    panelTitle: 'Let’s connect.',
    emailLabel: 'Email',
    wechat: {
      label: 'WeChat publication',
      name: 'Liz’s AI Iced Americano',
      hint: 'Scan with WeChat to follow',
      qrImage: '/assets/wechat-qr.jpg',
      qrAlt: 'WeChat QR code for Liz’s AI Iced Americano',
      qrLabel: 'View full-size QR code',
    },
  },
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/qiongzhuli/' },
    { label: 'GitHub', href: 'https://github.com/LizabethLi?tab=repositories' },
    { label: 'RedNote', href: 'https://xhslink.cn/o/2I9ecClBarf' },
  ],
  footer: {
    year: '2026',
  },
  ui: {
    copyLabel: 'Copy email', copiedLabel: 'Copied!',
  },
};
