import type { Content } from './types';

const en: Content = {
  home: {
    meta: {
      title: 'Bilingual Company Website Design Services | Wasmuna',
      description:
        'Company website design services in Arabic and English: custom design, Google-ready pages, fast hosting with no monthly fees, and a full handover to you.',
    },
    hero: {
      eyebrow: 'Company website design · Arabic & English',
      title: 'Company websites, built in (two languages).',
      sub: 'We design, build and launch bilingual websites for companies anywhere, then hand you every key. No monthly hosting fees.',
      primary: 'Request a quote',
      secondary: 'See what is included',
      note: 'Remote-first. Clients worldwide.',
      cards: ['Engineering', 'Clinic', 'Logistics', 'Law firm', 'Real estate', 'Consulting', 'Trading', 'Education', 'Contracting', 'Hospitality'],
    },
    statement:
      'Most company websites are slow, English-only and rented. We build yours (fast), (bilingual) and (yours), from the first sketch to the last account handed over.',
    included: {
      eyebrow: 'What is included',
      title: 'Everything a company website needs. (Nothing it does not.)',
      items: [
        { title: 'Arabic + English', text: 'Two complete languages, with a correct right-to-left layout for Arabic. Not a translation plugin.' },
        { title: 'Custom design', text: 'Built around your brand, colours and company profile. No recycled template.' },
        { title: 'One page per service', text: 'Each service gets its own page, written and structured to be found on Google.' },
        { title: 'Copy in both languages', text: 'We write and translate the website copy from your company profile, and you approve every word.' },
        { title: 'Quote form', text: 'Requests reach your inbox directly, with spam protection built in.' },
        { title: 'Fast global hosting', text: 'Served from a worldwide network. No monthly hosting fees for a typical company site.' },
        { title: 'Domain + HTTPS', text: 'Domain connection, secure certificate and clean redirects, all set up for you.' },
        { title: 'Google setup', text: 'Analytics, Search Console and Business Profile, connected and tested.' },
        { title: 'Keyword research', text: 'What your customers actually search for, in Arabic and English, mapped to your pages.' },
        { title: 'Full handover', text: 'Every account in your company name. You own the code, the domain and the data.' },
      ],
    },
    demo: {
      eyebrow: 'Two languages, one site',
      title: 'Switch the language. (Watch it mirror.)',
      text: 'Arabic is not English flipped by a plugin. Navigation, reading order and layout mirror correctly, on every screen size.',
      langLabel: 'Language',
      deviceLabel: 'Device',
      devices: ['Desktop', 'Tablet', 'Phone'],
      mock: {
        en: { brand: 'yourcompany', nav: ['Services', 'Projects', 'About', 'Contact'], title: 'Engineering solutions you can rely on.', sub: 'Design, supply and installation for industrial projects.', cta: 'Request a quote', cards: ['Design', 'Supply', 'Installation'] },
        ar: { brand: 'شركتك', nav: ['الخدمات', 'المشاريع', 'من نحن', 'تواصل'], title: 'حلول هندسية يمكنك الاعتماد عليها.', sub: 'تصميم وتوريد وتركيب للمشاريع الصناعية.', cta: 'اطلب عرض سعر', cards: ['التصميم', 'التوريد', 'التركيب'] },
      },
    },
    services: {
      eyebrow: 'Services',
      title: 'One service, (done completely).',
      items: [
        { key: 'website-design', title: 'Website design', text: 'Custom bilingual design and build, based on your brand and company profile.' },
        { key: 'seo-google-setup', title: 'SEO & Google setup', text: 'Keyword research, search-ready structure, Analytics, Search Console and Business Profile.' },
        { key: 'hosting-launch', title: 'Hosting & launch', text: 'Domain, HTTPS, fast global hosting with no monthly fees, and a clean handover.' },
        { key: 'website-maintenance', title: 'Maintenance', text: 'Changes and updates when you need them. No monthly contract.' },
      ],
    },
    process: {
      eyebrow: 'Process',
      title: 'From brief to (launch), in six clear steps.',
      steps: [
        { title: 'Brief', text: 'You send your company profile and goals. We confirm scope, pages and timeline.' },
        { title: 'Content', text: 'We write the copy in Arabic and English and map keywords to every page.' },
        { title: 'Build', text: 'We design and build the site, page by page, in both languages.' },
        { title: 'Review', text: 'You review on a private link. We apply your corrections in rounds.' },
        { title: 'Launch', text: 'Domain, HTTPS, form, Google tools: connected, tested, live.' },
        { title: 'Handover', text: 'Every account moves to your name, with a simple guide to what you own.' },
      ],
      link: 'See the full process',
    },
    hosting: {
      eyebrow: 'Hosting',
      figure: '0',
      unit: '/ month hosting',
      title: 'Fast hosting. (No monthly fees.)',
      text: 'Your site is served from a global network on a free plan that a typical company website stays well within. We explain the limits before launch, so there are no surprises.',
      points: ['Global network', 'HTTPS by default', 'Security headers', 'No server to maintain'],
    },
    ownership: {
      eyebrow: 'Ownership',
      title: 'Everything in (your name).',
      text: 'We create every account on your company email, give you full control, and keep only the access you choose to give us.',
      accounts: ['Domain', 'Hosting', 'Code repository', 'Form email', 'Google Analytics', 'Search Console', 'Business Profile', 'DNS', 'Security keys'],
    },
    why: {
      eyebrow: 'Why Wasmuna',
      title: 'Built properly, (handed over completely).',
      items: [
        { title: 'Bilingual by design', text: 'Arabic and English are planned together from day one, so neither feels like an afterthought.' },
        { title: 'Built to be found', text: 'Clean structure, one page per service and keyword research in both languages.' },
        { title: 'You own it all', text: 'No lock-in. The domain, code, hosting and data belong to your company.' },
        { title: 'Remote-first', text: 'We work with companies anywhere, with clear written steps and reviews on a private link.' },
      ],
    },
    faq: [
      { q: 'Do I pay monthly for hosting?', a: 'No. We host on a free plan of a global network that a typical company website stays within. If your site ever needs more, we tell you before anything changes.' },
      { q: 'Who owns the website?', a: 'You do. Every account is created in your company name, and you receive the code, the domain and all data.' },
      { q: 'Do you write the Arabic and English copy?', a: 'Yes. We write and translate the copy from your company profile and material. You review and approve every page.' },
      { q: 'How much does a company website cost?', a: 'It depends on the number of pages, languages and how ready your content is. Send a request and we reply with a clear quote.' },
    ],
    distort: {
      eyebrow: 'Custom design',
      title: 'Not a template. (Yours.)',
      text: 'No theme that a thousand other companies already use. Every layout, colour and detail starts from your brand.',
      label: 'Effect',
      amount: 'Amount',
      modes: ['Off', 'Flare', 'Prism', 'Bend'],
    },
    devices: {
      eyebrow: 'Every screen',
      title: 'On every (screen).',
      text: 'Designed and tested on phones, tablets and desktops, in both languages, before launch.',
      points: ['Phone', 'Tablet', 'Desktop'],
    },
    chat: {
      eyebrow: 'After launch',
      title: 'Changes? (Just ask.)',
      text: 'Send a message, a screenshot or a list. We make the change in both languages and tell you exactly what changed.',
      channels: ['Message', 'Screenshot', 'List of corrections'],
      input: 'Describe a change…',
      cursor: 'Wasmuna',
      messages: [
        { from: 'client', text: 'Hi, can you add a page for our new service, Solar installation?' },
        { from: 'us', text: 'Sure. Added in English and Arabic, and linked from Services.' },
        { from: 'client', text: 'Great. Please update our phone number too.' },
        { from: 'us', text: 'Done. Updated on every page.' },
      ],
      toasts: ['Wasmuna added “Solar installation” (EN + AR)', 'Wasmuna updated the phone number'],
      newNav: 'Solar',
      newCard: 'Solar installation',
      phoneOld: '+1 555 0100',
      phoneNew: '+1 555 0199',
    },
  },

  services: {
    meta: {
      title: 'Website Design and Development Services | Wasmuna',
      description:
        'Website design and development for companies: bilingual design, SEO and Google setup, hosting with no monthly fees, launch, handover and on-demand changes.',
    },
    eyebrow: 'Services',
    title: 'Website design and development, (end to end).',
    intro:
      'Wasmuna offers one service today: company websites. That one service covers everything from the first sketch to the moment every account is in your name. Here is how it breaks down.',
    cards: [
      { key: 'website-design', title: 'Website design', text: 'A custom bilingual website built around your brand.', points: ['Arabic + English', 'Custom design', 'Copy written for you', 'Quote form'] },
      { key: 'seo-google-setup', title: 'SEO & Google setup', text: 'A site structured to be found, with Google tools connected.', points: ['Keyword research', 'One page per service', 'Analytics + Search Console', 'Business Profile'] },
      { key: 'hosting-launch', title: 'Hosting & launch', text: 'Fast, secure hosting with no monthly fees, and a clean launch.', points: ['Domain + HTTPS', 'Global network', 'Redirects', 'Full handover'] },
      { key: 'website-maintenance', title: 'Maintenance', text: 'Changes after launch, whenever you need them.', points: ['On demand', 'No monthly contract', 'Search-safe updates', 'New pages'] },
    ],
    listTitle: 'Included in every website',
    list: [
      'Bilingual website (Arabic + English) with correct right-to-left layout',
      'Custom design based on your brand and company profile',
      'One page per service, built for Google search',
      'Website copy written and translated in both languages',
      'Contact and quote form that emails leads directly, with spam protection',
      'Fast, secure hosting on a global network with no monthly hosting fees',
      'Domain connection, HTTPS and redirects',
      'Google Analytics, Search Console and Business Profile setup',
      'Keyword research in Arabic and English',
      'Full handover: every account in your name',
    ],
    notTitle: 'Not offered (for now)',
    not: ['Online stores', 'Mobile apps', 'Monthly SEO retainers'],
  },

  service: {
    'website-design': {
      meta: {
        title: 'Company Website Design in Arabic & English | Wasmuna',
        description:
          'Custom company website design in Arabic and English: built on your brand and company profile, copy written for you, mobile-ready, with a quote form.',
      },
      nav: 'Website design',
      eyebrow: 'Website design',
      title: 'Company website design, in (Arabic and English).',
      intro:
        'Your website is often the first place a client checks before they call you. We design and build company websites that explain what you do clearly, in both Arabic and English, and turn visits into quote requests.',
      sections: [
        {
          h: 'What we design',
          p: [
            'A custom corporate website built around your brand: your logo, colours and the way your company presents itself in its profile. We do not start from a recycled template. We start from what your clients need to know before they contact you.',
            'A typical company website includes a home page, a page for each service, an about page, a projects or capabilities section if you have one, frequently asked questions, a contact page with a quote form, and a privacy policy.',
          ],
          list: ['Home page that states what you do in one clear line', 'One page per service', 'About and approach', 'Contact and quote form', 'Privacy policy', 'Bilingual 404 page'],
        },
        {
          h: 'Arabic and English, done properly',
          p: [
            'Arabic is planned from day one, not added at the end. Navigation, reading order, icons and layout mirror correctly from right to left, and mixed Arabic and English text renders in the right order.',
            'Each language has its own address (for example /services and /ar/services), so Google can show the right version to the right person, and visitors can switch languages from any page.',
            'Already have an English website? We can also add an Arabic version to an existing site, or redesign it completely.',
          ],
        },
        {
          h: 'Copy written for you',
          p: [
            'We write and translate the website copy in both languages, based on your company profile, your services and what your clients search for. You review every page and approve every word before launch. Official wording, such as licence or certificate text, stays exactly as issued.',
          ],
        },
        {
          h: 'Responsive and fast',
          p: [
            'Every page is designed for phones, tablets and desktops. Pages are built as lightweight static files, images are compressed and sized, and fonts are self-hosted, so the site loads fast even on a slow mobile connection.',
          ],
        },
        {
          h: 'A form that brings you leads',
          p: [
            'The quote form collects what you need to reply properly: name, company, contact details, what the client needs and an optional attachment. Requests arrive in your inbox directly, protected from spam by an invisible check rather than image puzzles.',
          ],
        },
      ],
      faq: [
        { q: 'Do you use templates?', a: 'No. Each website is designed around the client’s brand and content. We reuse proven technical foundations, not designs.' },
        { q: 'Can you add an Arabic version to my existing website?', a: 'Yes. We can add a full Arabic version with a correct right-to-left layout, or rebuild the site in both languages if the current one makes that difficult.' },
        { q: 'Do I need to write the content?', a: 'No. We write and translate the copy from your company profile and material. You review and approve it.' },
        { q: 'Will the website work on phones?', a: 'Yes. Every page is designed and tested on phone, tablet and desktop sizes in both languages.' },
        { q: 'Can I redesign my current website with you?', a: 'Yes. We review what works today, keep the addresses that already rank on Google where possible, and redirect the rest.' },
      ],
      related: ['seo-google-setup', 'hosting-launch', 'website-maintenance'],
    },

    'seo-google-setup': {
      meta: {
        title: 'Website SEO Setup and Google Tools | Wasmuna',
        description:
          'SEO-friendly company websites: keyword research in Arabic and English, one page per service, Analytics, Search Console and Business Profile setup.',
      },
      nav: 'SEO & Google setup',
      eyebrow: 'SEO & Google setup',
      title: 'A website built to be (found).',
      intro:
        'A beautiful website that nobody finds does not bring work. Every Wasmuna website is structured for search from the start, with keyword research in Arabic and English and Google’s tools connected before launch.',
      sections: [
        {
          h: 'Keyword research in two languages',
          p: [
            'We research what your potential clients actually type into Google, in Arabic and in English, and only for services you really offer. Each group of keywords is mapped to one page, so your pages do not compete with each other.',
            'You receive the keyword list as a spreadsheet, with every English keyword next to its Arabic equivalent and the page it belongs to.',
          ],
        },
        {
          h: 'An SEO-friendly structure',
          p: ['Search-ready structure is built into the website, not added later. Every page, in both languages, gets:'],
          list: [
            'A unique title and description written for search results',
            'Exactly one main heading',
            'Correct language links (hreflang) between Arabic and English versions',
            'Structured data for your organisation, services and FAQs',
            'A sitemap and robots file that point Google to every page',
            'Clean addresses and permanent redirects when an address changes',
          ],
        },
        {
          h: 'Google tools, connected',
          p: [
            'We set up Google Analytics so you can see visits and quote requests, and Google Search Console so you can see which searches bring people to your site. Both are created in your company name, verified and tested.',
            'If your company has a public address, we also set up your Google Business Profile, with your services listed in both languages and your website linked.',
          ],
        },
        {
          h: 'Measuring what matters',
          p: [
            'Analytics tracks the actions that matter for a company website: quote requests, email clicks and phone clicks. After launch, we submit your pages to Google for indexing so they start appearing in search as soon as possible.',
          ],
        },
        {
          h: 'What we do not promise',
          p: [
            'No honest provider can guarantee a position on Google. What we do is build every page so Google can understand it, connect the tools that show you real results, and give you a clear starting point.',
          ],
        },
        {
          h: 'What you receive',
          p: ['At launch, you have a clear record of what was set up and why:'],
          list: [
            'A keyword spreadsheet in Arabic and English, mapped to pages',
            'A page map showing which page targets which search',
            'Google Analytics with quote requests tracked as key events',
            'Search Console verified, with your sitemap submitted',
            'Your main pages submitted for indexing in both languages',
          ],
        },
        {
          h: 'Already have a website?',
          p: [
            'SEO and Google setup is included in every website we build. If you already have a website and mainly need Google set up properly, choose “SEO & Google setup” in the quote form. We will review your current site and tell you honestly what can be improved without rebuilding it.',
          ],
        },
      ],
      faq: [
        { q: 'Will my website appear on Google?', a: 'We build it to be indexed and submit it to Google after launch. Rankings depend on competition and time, so we do not promise positions.' },
        { q: 'Do you do Arabic SEO?', a: 'Yes. Keyword research and page structure are done in Arabic and English, with each language on its own address.' },
        { q: 'Do you offer monthly SEO?', a: 'Not for now. We set up the foundations at launch and make changes on demand afterwards.' },
        { q: 'Who owns the Analytics and Search Console accounts?', a: 'You do. Both are created on your company email and handed over with everything else.' },
      ],
      related: ['website-design', 'hosting-launch', 'website-maintenance'],
    },

    'hosting-launch': {
      meta: {
        title: 'Website Hosting with No Monthly Fees | Wasmuna',
        description:
          'Fast, secure website hosting with no monthly fees on a global network: domain connection, HTTPS, redirects, launch and a full handover in your name.',
      },
      nav: 'Hosting & launch',
      eyebrow: 'Hosting & launch',
      title: 'Fast hosting. (No monthly fees.)',
      intro:
        'Many companies pay every month to host a website that changes a few times a year. We host your website on a global network on a free plan, launch it on your domain, and hand everything over in your name.',
      sections: [
        {
          h: 'How there are no monthly hosting fees',
          p: [
            'A company website is mostly pages that do not change every minute. We build it as fast static pages and host it on Cloudflare’s global network, on a free plan that a typical company website stays well within. The quote form runs on the same network.',
            'Free plans have limits, for example on how many form emails can be sent per day. We explain them clearly before launch, and if your site ever needs more, we tell you before anything changes.',
          ],
        },
        {
          h: 'Fast and secure by default',
          p: ['Your site is served from data centres close to your visitors, wherever they are. Security is set up at launch, not later:'],
          list: ['HTTPS certificate, renewed automatically', 'Security headers checked and tested', 'Spam protection on the form', 'No server or plugins that need patching'],
        },
        {
          h: 'Domain connection and redirects',
          p: [
            'We connect your domain, set up the secure version of your address, and redirect every variation (with and without www, http and https) to one main address. If you are replacing an old website, we redirect old addresses to the closest new page, so you do not lose visitors or search rankings.',
          ],
        },
        {
          h: 'Launch day',
          p: [
            'Before launch we test every page in both languages, the form from the live domain, the redirects and the Google tools. You receive a short launch report with what was checked.',
          ],
        },
        {
          h: 'A full handover',
          p: [
            'Every account is created on your company email: domain management, hosting, code repository, form email and Google tools. You receive a simple handover guide that lists what you own, where your leads arrive, and what not to touch.',
          ],
        },
        {
          h: 'If your website grows',
          p: [
            'If your traffic or form volume ever outgrows the free plan, nothing breaks overnight. We look at the numbers with you and explain the options and their cost before anything changes. For most company websites, that day never comes.',
          ],
        },
        {
          h: 'What you receive',
          list: [
            'Your website live on your domain, with and without www',
            'HTTPS on every page, renewed automatically',
            'A working quote form tested from the live address',
            'A handover guide with every account and its purpose',
            'Security headers and redirects checked on launch day',
          ],
          p: ['At launch you receive:'],
        },
      ],
      faq: [
        { q: 'Is the hosting really free?', a: 'For a typical company website, yes: it runs on a free plan of a global network. We explain the plan’s limits before launch.' },
        { q: 'Do I need to buy a domain?', a: 'Yes, the domain is yours and is registered in your name. If you already have one, we connect it.' },
        { q: 'Will my company email stop working when you move the domain?', a: 'No. We keep your existing email records exactly as they are when we connect the domain.' },
        { q: 'What happens to my old website’s addresses?', a: 'We redirect them to the closest new pages, so existing links and search results keep working.' },
      ],
      related: ['website-design', 'seo-google-setup', 'website-maintenance'],
    },

    'website-maintenance': {
      meta: {
        title: 'Website Maintenance on Demand | Wasmuna',
        description:
          'Website maintenance on demand, with no monthly contract: content updates, new pages and services, design changes and search-safe edits in both languages.',
      },
      nav: 'Maintenance',
      eyebrow: 'Maintenance',
      title: 'Changes when you need them. (Not a monthly bill.)',
      intro:
        'After launch, most company websites need small changes a few times a year: a new service, a new photo, an updated phone number. We make them on demand, with no monthly maintenance contract.',
      sections: [
        {
          h: 'What we update',
          p: ['Send us a message, a screenshot or a list of corrections. Typical requests include:'],
          list: ['Text and translation updates in both languages', 'New service pages', 'New photos and images', 'Contact details and form recipients', 'Design adjustments', 'Removing outdated content'],
        },
        {
          h: 'How a change works',
          p: [
            'You send the request. We confirm the scope and, for anything beyond a quick fix, the price before starting. We make the change, check it, and publish it. You see the update live, usually with a short note of what changed.',
          ],
        },
        {
          h: 'Search-safe updates',
          p: [
            'Every change follows the same rules that kept your site search-ready at launch: unique titles and descriptions, both languages updated together, new pages added to the sitemap, and a permanent redirect whenever an address changes. Changes never leave a broken page behind.',
          ],
        },
        {
          h: 'No lock-in',
          p: [
            'Because the code, hosting and accounts are in your name, you are never obliged to come back to us. You can ask us for changes, or hand the repository to anyone you choose.',
          ],
        },
        {
          h: 'Why not a monthly plan?',
          p: [
            'A company website built as fast static pages has no server to patch and no plugins to update every week. That means it does not need someone paid to watch it every month. You pay for changes when you actually need them, and nothing when you do not.',
          ],
        },
        {
          h: 'With every change you receive',
          p: ['Each request ends with the same short checklist:'],
          list: [
            'The change published in both languages',
            'A note of what changed and where',
            'Any new or changed pages listed, with their titles',
            'Redirects for any address that moved',
            'New pages submitted to Google for indexing',
          ],
        },
      ],
      faq: [
        { q: 'Do I need a maintenance contract?', a: 'No. Maintenance is on demand. You contact us when you need a change.' },
        { q: 'How fast are changes made?', a: 'Small text changes are usually quick. For larger changes, we confirm the timeline with the scope before starting.' },
        { q: 'Do you maintain websites you did not build?', a: 'Our focus is websites we built. For others, send us the details and we will tell you honestly whether we can help.' },
        { q: 'Will changes affect my Google rankings?', a: 'We follow a search-safe checklist on every change, including redirects for any changed address.' },
      ],
      related: ['website-design', 'seo-google-setup', 'hosting-launch'],
    },
  },

  process: {
    meta: {
      title: 'Website Design Process, Step by Step | Wasmuna',
      description:
        'How Wasmuna builds a company website: brief, content in Arabic and English, design and build, review rounds, launch and a full handover in your name.',
    },
    eyebrow: 'Process',
    title: 'Six steps from brief to (handover).',
    intro:
      'We work remotely with companies anywhere, so every step is written down, every review happens on a private link, and you always know what comes next.',
    youLabel: 'You',
    usLabel: 'We',
    steps: [
      { title: 'Brief', text: 'We agree on the scope: pages, languages, form fields and what success looks like.', you: 'Send your company profile, logo and goals.', us: 'Confirm scope, timeline and quote in writing.' },
      { title: 'Content', text: 'The website copy is written in Arabic and English, and keywords are mapped to pages.', you: 'Answer a few questions and approve the page plan.', us: 'Write and translate the copy and research keywords.' },
      { title: 'Build', text: 'The site is designed and built page by page in both languages, on phone and desktop.', you: 'Nothing, unless we need a missing detail.', us: 'Design, build and test every page.' },
      { title: 'Review', text: 'You review the website on a private link and send corrections in any format.', you: 'Review and send corrections.', us: 'Apply corrections in rounds and confirm each one.' },
      { title: 'Launch', text: 'The website goes live on your domain, with HTTPS, the form and Google tools tested.', you: 'Give access to your domain settings.', us: 'Connect, test and launch.' },
      { title: 'Handover', text: 'Every account moves to your company name with a simple guide to what you own.', you: 'Keep your logins safe.', us: 'Hand over everything and stay available for changes.' },
    ],
    after: {
      h: 'After launch',
      p: ['Need a change later? Maintenance is on demand. Send a request whenever you need it, with no monthly contract.'],
    },
  },

  about: {
    meta: {
      title: 'About Wasmuna, a Remote Website Design Company',
      description:
        'Wasmuna is a remote-first website design company building bilingual Arabic and English company websites for clients worldwide, and handing them over fully.',
    },
    eyebrow: 'About',
    title: 'We connect companies to the (web).',
    intro:
      'Wasmuna Digital Transformation is a remote-first studio. Today we focus on one thing: company websites, built properly in Arabic and English, and handed over completely.',
    sections: [
      {
        h: 'Why one service',
        p: [
          'Doing one thing lets us do it completely: design, copy, search structure, hosting, launch and handover, without passing your project between departments. When we add new services, they will meet the same standard.',
        ],
      },
      {
        h: 'Working with clients worldwide',
        p: [
          'We work remotely, so where you are does not matter. Briefs, page plans and corrections are written down, reviews happen on a private link, and decisions are confirmed in writing.',
        ],
      },
      {
        h: 'Our name',
        p: [
          'Wasmuna (وسمُنا) comes from the Arabic word for a mark or brand. Our tagline, Connected systems. Limitless possibilities., is how we think about every website: one connected system for your brand, your leads and your search presence.',
        ],
      },
    ],
    principlesTitle: 'How we work',
    principles: [
      { title: 'Clear in writing', text: 'Scope, timeline and changes are always confirmed in writing.' },
      { title: 'Honest about limits', text: 'We explain what free plans include and never promise Google rankings.' },
      { title: 'Yours, completely', text: 'Every account is in your name. No lock-in.' },
      { title: 'Both languages, equally', text: 'Arabic and English get the same care and quality.' },
    ],
  },

  faq: {
    meta: {
      title: 'Website Design FAQ: Cost, Hosting, Ownership | Wasmuna',
      description:
        'Answers about company website design with Wasmuna: cost, timelines, hosting with no monthly fees, ownership, Arabic and English content and maintenance.',
    },
    eyebrow: 'FAQ',
    title: 'Questions, (answered).',
    intro: 'Short answers to what companies ask us most. Something missing? Email us and we will add it.',
    groups: [
      {
        title: 'Cost and timeline',
        items: [
          { q: 'How much does a company website cost?', a: 'The cost depends on the number of pages and services, the languages, and how ready your content and photos are. We do not publish fixed packages because two companies rarely need the same site. Send a request and we reply with a clear, written quote.' },
          { q: 'How long does it take to build a website?', a: 'A typical company website takes about one month. The actual time depends on how quickly you reply to our questions and reviews, and on the changes you request. We confirm the timeline in writing with the quote.' },
          { q: 'Do you require payment in advance?', a: 'Payment terms are set out in the quote before any work starts.' },
        ],
      },
      {
        title: 'Hosting and ownership',
        items: [
          { q: 'Do I pay monthly for website hosting?', a: 'No. We host your website on a free plan of a global network that a typical company website stays within. We explain the limits before launch.' },
          { q: 'Who owns the website?', a: 'You do. The domain, code repository, hosting, form email and Google accounts are all created in your company name.' },
          { q: 'What if I want to move to another provider later?', a: 'You can. Everything is in your name, so you can hand the code repository to anyone you choose.' },
          { q: 'Will my company email keep working?', a: 'Yes. When we connect your domain, we keep your existing email records exactly as they are.' },
        ],
      },
      {
        title: 'Languages and content',
        items: [
          { q: 'Do you write the Arabic and English copy?', a: 'Yes. We write and translate the copy from your company profile and material, and you approve every page.' },
          { q: 'Can I have only one language?', a: 'Yes. Most clients choose both, but a single-language website is possible.' },
          { q: 'Can you add Arabic to my existing English website?', a: 'Yes, with a correct right-to-left layout, or we can rebuild the site in both languages if that is simpler.' },
        ],
      },
      {
        title: 'After launch',
        items: [
          { q: 'Do you offer maintenance?', a: 'Yes, on demand. You contact us when you need a change. There is no monthly contract.' },
          { q: 'Will my website appear on Google?', a: 'We build every page to be indexed and submit the site to Google after launch. No one can honestly guarantee rankings.' },
          { q: 'Where do form requests go?', a: 'Directly to the email address you choose. You can change the recipient at any time.' },
        ],
      },
    ],
  },

  contact: {
    meta: {
      title: 'Request a Website Design Quote | Wasmuna',
      description:
        'Request a quote for your company website. Tell us about your company, the languages and pages you need, and we reply with a clear scope, timeline and price.',
    },
    eyebrow: 'Contact',
    title: 'Request a (quote).',
    intro: 'Tell us about your company and what you need. We reply by email with a clear scope, timeline and quote.',
    emailLabel: 'Prefer email?',
    asideTitle: 'What happens next',
    asideSteps: ['We read your request and company profile.', 'We reply with questions, if any.', 'You receive a written scope, timeline and quote.'],
    form: {
      name: 'Full name', company: 'Company name', email: 'Email', phone: 'Phone',
      phoneHint: 'International format, for example +44 20 1234 5678',
      website: 'Current website', websiteHint: 'If you have one',
      need: 'What do you need?',
      needOptions: ['New website', 'Redesign', 'Arabic version for an existing site', 'SEO & Google setup', 'Other'],
      languages: 'Languages needed', langOptions: ['English', 'Arabic', 'Both'],
      timeline: 'Preferred timeline', timelineOptions: ['As soon as possible', 'Within 1 month', '1 to 3 months', 'Just exploring'],
      details: 'Project details', detailsHint: 'Your services, number of pages, anything we should know',
      file: 'Attachment', fileHint: 'Company profile or brief. PDF, DOC, DOCX, PNG, JPG or WebP, up to 7 MB',
      consent: 'I agree that Wasmuna may use these details to reply to my request, as described in the', consentLink: 'privacy policy',
      optional: 'optional', select: 'Select',
      submit: 'Send request', sending: 'Sending…',
      success: 'Thank you. (Request received.)', successText: 'We will reply by email shortly. Please check your spam folder if you do not see our reply.',
      error: 'Something went wrong and your request was not sent. Please try again, or email us directly.',
      errors: {
        required: 'This field is required.', email: 'Enter a valid email address.',
        phone: 'Use international format starting with + and the country code.', url: 'Enter a valid web address.',
        fileType: 'This file type is not accepted.', fileSize: 'The file is larger than 7 MB.',
        consent: 'Please accept the privacy policy.', captcha: 'Please complete the security check.',
      },
    },
  },

  privacy: {
    meta: {
      title: 'Privacy Policy | Wasmuna',
      description:
        'How Wasmuna collects, uses and protects the personal data you share through the quote form and website analytics, how long it is kept, and your rights.',
    },
    title: 'Privacy policy',
    updated: 'Last updated: December 2026',
    sections: [
      { h: 'Who we are', p: ['This website is operated by Wasmuna Digital Transformation ("Wasmuna", "we"). You can contact us at care@wasmuna.com.'] },
      { h: 'Data we collect', p: ['When you submit the quote form, we receive the details you enter: your name, company, email, phone number (optional), current website (optional), project details, your selections and any file you attach.', 'When you browse the website, privacy-friendly analytics record aggregated usage such as pages viewed and the type of device. If Google Analytics is enabled, it uses cookies to measure visits and form submissions.'] },
      { h: 'How we use it', p: ['We use form details only to reply to your request, prepare a quote and communicate about your project. We use analytics to understand how the website is used and to improve it. We do not sell your data.'] },
      { h: 'Service providers', p: ['We use trusted providers to run this website: Cloudflare (hosting, security and spam protection), Resend (sending form emails) and, if enabled, Google Analytics. They process data on our behalf and only as needed to provide their service.'] },
      { h: 'How long we keep it', p: ['We keep form requests for as long as needed to handle your request and any resulting project, and for a reasonable period afterwards for our records. You can ask us to delete them at any time.'] },
      { h: 'Your rights', p: ['You can ask to access, correct or delete your personal data, or object to how we use it, by emailing care@wasmuna.com. We will reply within a reasonable time.'] },
      { h: 'Changes', p: ['We may update this policy. The date at the top shows the latest version.'] },
    ],
    note: '',
  },
};

export default en;
