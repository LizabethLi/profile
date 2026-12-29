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
      'Hi, I’m Lizabeth. I build enterprise AI systems, with a focus on agent harnesses. I write about engineering decisions and lessons from production, and I’m exploring agent infrastructure.',
      'Here you’ll find notes on AI research, engineering, and open-source projects, alongside tools I build for my own needs. I also share conversations from Research AI+, community stories, and moments from travel and everyday life.',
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
    summary: 'AI/ML technical leader owning technical direction, architecture, evaluation, and end-to-end delivery of enterprise AI systems. Current work focuses on LLM applications and agent systems for business analysis, social listening, and insight discovery, with hands-on responsibility for agent harness design, workflow orchestration, core development, and optimization. Experience spans large-scale consumer platforms and regulated enterprise environments, with a background in NLP, graph ML, and predictive modeling.',
    work: [
      {
        period: 'Nov 2023 — Present', location: 'Shanghai, China',
        role: 'Data Science Manager (Technical Owner, Enterprise AI Products)', company: 'MSD China',
        team: 'Advanced Analytics · Top-10 Global Pharmaceutical Company',
        highlightLabels: ['Business Analysis Copilot', 'Social Listening & Marketing Intelligence Platform'],
        summary: 'Lead the end-to-end delivery and maintenance of two 0-to-1 enterprise AI products, owning the product roadmap, LLM/ML architecture, evaluation strategy, and release quality, building retrieval and orchestration components, backend services, and user-facing applications and managing CI/CD, logging, monitoring, production releases, and rollback.',
        highlights: [
          'Business Analysis Copilot: Design and build an ontology-driven assistant for sales performance analysis and business diagnostics. Connect business entities and metrics with reusable analytical logic and callable tools, enforce role- and scope-based permissions, and combine deterministic calculations with evidence-checked LLM narratives.',
          'Social Listening & Marketing Intelligence Platform: Architect and build a platform combining ML/NLP analytics, RAG/Elasticsearch retrieval, and GenAI synthesis to analyze consumer sentiment, potential risks, campaign message recall, and emerging topics. Embed it in biweekly leadership reporting, retaining user review of content selection and ordering; reduce insight synthesis and report preparation from approximately two weeks to one day.',
          'Establish and maintain evaluation and release criteria covering retrieval quality, answer relevance, hallucination risk, structured-output quality, and task completion. Use recurring evaluations, user review, and business feedback to improve prompts, retrieval, usability, and reliability.',
          'Coordinate and guide up to four internal and external contributors, defining module ownership, priorities, milestones, and acceptance criteria. Work with IT, compliance, business, and global teams to resolve technical trade-offs and coordinate production releases.',
        ],
        stack: ['GenAI', 'RAG', 'Elasticsearch', 'LLM evaluation'],
      },
      {
        period: 'Apr 2022 — Nov 2023', location: 'Shanghai, China',
        role: 'Senior Data Scientist', company: 'PwC Information Technologies',
        team: 'AI & Data Analytics Team · A technology subsidiary of PwC US',
        summary: 'Led technical delivery of enterprise question-answering and knowledge-retrieval applications using LLMs, retrieval-augmented generation, LangChain, and vector databases; mentored junior data scientists across China and India.',
        highlights: [
          'Built the information extraction module for an intelligent clinical trial design platform serving major US pharmaceutical clients. Fine-tuned BERT to extract entities and relationships from historical trial documents into structured data for protocol analysis and design; deployed the module on AWS using Docker.',
          'Designed ML solution architectures for anomaly detection and user conversion prediction, translating ambiguous requirements into technical scope, model designs, and implementation plans. Partnered with business, product, and engineering teams throughout delivery.',
        ],
        stack: ['LangChain', 'Vector databases', 'BERT', 'AWS', 'Docker'],
      },
      {
        period: 'Dec 2019 — Mar 2021', location: 'Shenzhen, China',
        role: 'Algorithm Engineer', company: 'Tencent',
        team: 'Risk Management and Analytics Center',
        summary: 'Owned large-scale anomaly detection and risk intelligence ML projects for 1B+ WeChat Pay users, applying social network analysis, graph-based deep learning, machine learning, and NLP to identify high-risk behaviors across payment scenarios.',
        highlights: [
          'Delivered end-to-end ML and analytics solutions for overseas payment products, from data wrangling and feature engineering to model development, risk strategy design, deployment automation, and business dashboards.',
          'Partnered with product, operations, and engineering teams to launch and improve human-in-the-loop review products, increasing operational efficiency by 50% through model-driven risk detection, case prioritization, and workflow support.',
        ],
        stack: ['Graph ML', 'NLP', 'Risk intelligence', 'Human-in-the-loop'],
      },
      {
        period: 'Apr 2017 — Nov 2019', location: 'Shanghai, China',
        role: 'Data Scientist', company: 'Agricultural Bank of China',
        team: 'Data Science Team',
        summary: 'Built large-scale customer targeting and predictive models that identified 150M prospects and contributed to 7M new customer acquisitions across banking products.',
        highlights: [
          'Developed credit evaluation scorecards, fraud detection strategies, and executive reporting systems, combining statistical modeling and business analytics to balance risk control, user experience, and business growth.',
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
