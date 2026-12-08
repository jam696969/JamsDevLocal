export type Language = 'en' | 'fil'
export type DemoSlug = 'restaurant' | 'real-estate' | 'healthcare' | 'beauty-salon' | 'construction'

const demoSlugs: DemoSlug[] = ['restaurant', 'real-estate', 'healthcare', 'beauty-salon', 'construction']

export function isDemoPagePath(pathname: string) {
  const normalizedPath = pathname.replace(/\/+$/, '')
  return demoSlugs.some((slug) => normalizedPath.endsWith(`/demos/${slug}`))
}

type DemoCopy = {
  name: string
  description: string
  style: string
  features: string[]
}

type ChecklistSection = {
  title: string
  items: string[]
}

export type SiteCopy = {
  nav: {
    home: string
    demos: string
    about: string
    services: string
    faq: string
    checklist: string
    startProject: string
    language: string
    openMenu: string
    closeMenu: string
    primaryNavigation: string
  }
  accessibility: {
    progress: string
  }
  footer: {
    tagline: string
    facebook: string
    portfolio: string
  }
  home: {
    eyebrow: string
    title: string
    description: string
    exploreDemos: string
    startProject: string
    previewLabel: string
    categoryEyebrow: string
    categoryTitle: string
    exploreDemo: string
    featuresLabel: string
    processEyebrow: string
    processTitle: string
    process: { title: string; description: string }[]
    servicesLink: string
    checklistLink: string
  }
  catalog: {
    eyebrow: string
    title: string
    searchLabel: string
    searchPlaceholder: string
    styleLabel: string
    allStyles: string
    demoCountOne: string
    demoCountMany: string
    viewDemo: string
    empty: string
    previewAlt: string
  }
  about: {
    eyebrow: string
    title: string
    heading: string
    description: string
    approach: string
    values: string[]
  }
  services: {
    eyebrow: string
    title: string
    services: { title: string; description: string }[]
    projectEyebrow: string
    projectTitle: string
    projectDescription: string
    itemsTitle: string
    items: string[]
    bannerEyebrow: string
    bannerTitle: string
    startProject: string
    checklistLink: string
  }
  contact: {
    eyebrow: string
    title: string
    description: string
    email: string
    call: string
    facebook: string
    portfolio: string
    name: string
    namePlaceholder: string
    emailPlaceholder: string
    details: string
    detailsPlaceholder: string
    submit: string
    gmailStatus: string
    gmailReview: string
    gmailFallback: string
    emailAppFallback: string
  }
  faq: {
    eyebrow: string
    title: string
    items: { question: string; answer: string }[]
  }
  checklist: {
    eyebrow: string
    title: string
    description: string
    print: string
    printHint: string
    sections: ChecklistSection[]
  }
  notFound: {
    title: string
    returnHome: string
  }
  demos: Record<DemoSlug, DemoCopy>
}

export const siteCopy: Record<Language, SiteCopy> = {
  en: {
    nav: {
      home: 'Home',
      demos: 'Website Demos',
      about: 'About',
      services: 'Services',
      faq: 'FAQ',
      checklist: 'Free Checklist',
      startProject: 'Start a Project',
      language: 'Language',
      openMenu: 'Open navigation',
      closeMenu: 'Close navigation',
      primaryNavigation: 'Main navigation',
    },
    accessibility: {
      progress: 'Page scroll progress',
    },
    footer: {
      tagline: 'Modern websites for ambitious local businesses.',
      facebook: 'Facebook',
      portfolio: 'Portfolio',
    },
    home: {
      eyebrow: 'Web design for growing businesses',
      title: 'A website that feels like your business.',
      description: 'Explore custom industry demos built to communicate trust, showcase your work, and turn attention into inquiries.',
      exploreDemos: 'Explore Website Demos',
      startProject: 'Start a Project',
      previewLabel: 'Website demo previews',
      categoryEyebrow: 'Built around your industry',
      categoryTitle: 'Choose a direction for your next website.',
      exploreDemo: 'Explore this demo',
      featuresLabel: 'features',
      processEyebrow: 'A clear, collaborative process',
      processTitle: 'From the first conversation to a site ready to share.',
      process: [
        { title: 'Understand', description: 'Clarify your business, audience, and what the website needs to do.' },
        { title: 'Design', description: 'Shape the content and visual direction around your brand.' },
        { title: 'Build', description: 'Create a responsive site and review the details together.' },
      ],
      servicesLink: 'Explore services & process',
      checklistLink: 'Get the free planning checklist',
    },
    catalog: {
      eyebrow: 'Industry website demos',
      title: 'Find the right starting point.',
      searchLabel: 'Search demos',
      searchPlaceholder: 'Search by industry or feature',
      styleLabel: 'Filter by design style',
      allStyles: 'All styles',
      demoCountOne: 'demo found',
      demoCountMany: 'demos found',
      viewDemo: 'View Demo',
      empty: 'No demos match that search. Try another term or choose all styles.',
      previewAlt: 'website preview',
    },
    about: {
      eyebrow: 'About JamsDevLocal',
      title: 'Thoughtful websites for real local businesses.',
      heading: 'A practical, creative web partner',
      description: 'JamsDevLocal helps businesses establish a professional online presence through modern, responsive, and user-friendly websites.',
      approach: 'Our approach',
      values: [
        'Understand the business and audience',
        'Design clear paths to inquiry',
        'Build for mobile and desktop',
        'Keep maintenance and handoff simple',
      ],
    },
    services: {
      eyebrow: 'Services',
      title: 'From first idea to a polished web presence.',
      services: [
        { title: 'Business Website Development', description: 'Complete websites shaped around your brand, content, and goals.' },
        { title: 'Website Redesign', description: 'Refresh an existing site with stronger structure and visual quality.' },
        { title: 'Landing Page Development', description: 'Focused pages for campaigns, products, services, or launches.' },
        { title: 'Responsive Design', description: 'Consistent experiences across phones, tablets, and desktop screens.' },
        { title: 'UI/UX Improvements', description: 'Clearer navigation, layouts, forms, and calls to action.' },
        { title: 'Website Maintenance', description: 'Ongoing updates and practical improvements after launch.' },
      ],
      projectEyebrow: 'A typical project',
      projectTitle: 'Clear steps, shared decisions.',
      projectDescription: 'Every project is different. Scope, timing, and final deliverables are agreed together before work begins.',
      itemsTitle: 'Items to define together',
      items: [
        'Page structure and content needs',
        'Visual direction and responsive layouts',
        'Frontend implementation and review rounds',
        'Launch checklist and handoff requirements',
      ],
      bannerEyebrow: 'Have a project in mind?',
      bannerTitle: 'Let’s plan a website that fits your business.',
      startProject: 'Start a Project',
      checklistLink: 'Prepare with the free website checklist',
    },
    contact: {
      eyebrow: 'Start a Project',
      title: 'Tell us what you want your website to achieve.',
      description: 'Tell me a little about your project and choose the contact method that works for you.',
      email: 'Email',
      call: 'Call',
      facebook: 'Message me on Facebook',
      portfolio: 'View my portfolio',
      name: 'Name',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'you@example.com',
      details: 'Project details',
      detailsPlaceholder: 'What are you looking to build?',
      submit: 'Open Gmail Draft',
      gmailStatus: 'Your message is ready to email',
      gmailReview: 'Review the draft and press Send. If Gmail did not open, choose:',
      gmailFallback: 'Open Gmail draft',
      emailAppFallback: 'Open in your email app',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: 'A few helpful answers before we get started.',
      items: [
        { question: 'What do you need from me to begin?', answer: 'A short description of your business, your goals, preferred contact details, and any existing logo, photos, or text are a useful start. The planning checklist can help you gather the details.' },
        { question: 'How does the website project process work?', answer: 'We start by understanding your audience and goals, agree on the scope and visual direction, then build and review the responsive website together before launch.' },
        { question: 'Can I request changes during the project?', answer: 'Yes. Review points are agreed as part of the project scope so you can share feedback and refine the work before it is finalized.' },
        { question: 'Will the website work on phones and tablets?', answer: 'Responsive layouts are part of the service. Pages are designed to adapt to common phone, tablet, and desktop screen sizes.' },
        { question: 'Do you provide support after launch?', answer: 'Post-launch support and maintenance can be discussed and included in the agreed scope, depending on what your website needs.' },
      ],
    },
    checklist: {
      eyebrow: 'Free planning resource',
      title: 'Website project planning checklist',
      description: 'Gather these details before your first web project conversation. Check off what you have, then print or save this page as a PDF.',
      print: 'Print / Save as PDF',
      printHint: 'In the print dialog, choose “Save as PDF” to download a copy.',
      sections: [
        {
          title: 'Your business',
          items: ['Business name and a short description', 'Your main products or services', 'The areas or communities you serve', 'What makes your business different'],
        },
        {
          title: 'Your customers and goals',
          items: ['Who the website is for', 'What visitors should do (call, book, buy, or inquire)', 'The most important questions customers ask', 'How you will know the website is working'],
        },
        {
          title: 'Content and brand',
          items: ['Logo and brand colors, if available', 'Photos or examples of work you can use', 'Page text, service details, and contact information', 'A few websites or visual styles you like'],
        },
        {
          title: 'Practical details',
          items: ['Preferred launch date or timeline', 'Existing domain name and website access, if any', 'Features you need (forms, booking, maps, or payments)', 'Who will review content and approve the finished site'],
        },
      ],
    },
    notFound: {
      title: 'That page could not be found.',
      returnHome: 'Return Home',
    },
    demos: {
      restaurant: {
        name: 'Restaurant & Cafe',
        description: 'Premium dining experience with menus, gallery, and reservations.',
        style: 'Warm editorial',
        features: ['Menu filtering', 'Reservations', 'Gallery'],
      },
      'real-estate': {
        name: 'Real Estate Agency',
        description: 'Property discovery for a refined residential brokerage.',
        style: 'Luxury brokerage',
        features: ['Property search', 'Filters', 'Inquiries'],
      },
      healthcare: {
        name: 'Healthcare & Dental',
        description: 'A calm, trustworthy clinic experience for modern patients.',
        style: 'Clinical minimal',
        features: ['Services', 'Doctor profiles', 'Appointments'],
      },
      'beauty-salon': {
        name: 'Beauty Salon & Spa',
        description: 'An elegant service and booking experience for beauty brands.',
        style: 'Soft luxury',
        features: ['Service pricing', 'Staff', 'Booking'],
      },
      construction: {
        name: 'Construction & Contractor',
        description: 'A confident portfolio and quote experience for contractors.',
        style: 'Industrial modern',
        features: ['Projects', 'Process', 'Quote request'],
      },
    },
  },
  fil: {
    nav: {
      home: 'Home',
      demos: 'Mga Demo ng Website',
      about: 'Tungkol',
      services: 'Mga Serbisyo',
      faq: 'Mga Tanong',
      checklist: 'Libreng Checklist',
      startProject: 'Magsimula ng Proyekto',
      language: 'Wika',
      openMenu: 'Buksan ang nabigasyon',
      closeMenu: 'Isara ang nabigasyon',
      primaryNavigation: 'Pangunahing nabigasyon',
    },
    accessibility: {
      progress: 'Pag-usad ng pag-scroll sa pahina',
    },
    footer: {
      tagline: 'Mga makabagong website para sa mga lokal na negosyong may ambisyon.',
      facebook: 'Facebook',
      portfolio: 'Portfolio',
    },
    home: {
      eyebrow: 'Disenyo ng website para sa lumalagong negosyo',
      title: 'Website na akma sa iyong negosyo.',
      description: 'Tingnan ang mga demo para sa iba’t ibang industriya—idinisenyo para magbigay ng tiwala, ipakita ang iyong trabaho, at makahikayat ng mga katanungan.',
      exploreDemos: 'Tingnan ang mga demo',
      startProject: 'Magsimula ng Proyekto',
      previewLabel: 'Mga preview ng website',
      categoryEyebrow: 'Ayon sa iyong industriya',
      categoryTitle: 'Pumili ng direksiyon para sa susunod mong website.',
      exploreDemo: 'Tingnan ang demo',
      featuresLabel: 'mga feature',
      processEyebrow: 'Malinaw at sama-samang proseso',
      processTitle: 'Mula sa unang usapan hanggang sa website na handa nang ilunsad.',
      process: [
        { title: 'Unawain', description: 'Alamin ang iyong negosyo, mga customer, at layunin ng website.' },
        { title: 'Disenyo', description: 'Ayusin ang nilalaman at itsura ayon sa iyong brand.' },
        { title: 'Buuin', description: 'Gumawa ng responsive na website at suriin ito nang magkasama.' },
      ],
      servicesLink: 'Tingnan ang mga serbisyo at proseso',
      checklistLink: 'Kunin ang libreng checklist sa pagpaplano',
    },
    catalog: {
      eyebrow: 'Mga demo ng website ayon sa industriya',
      title: 'Hanapin ang tamang panimula.',
      searchLabel: 'Maghanap ng demo',
      searchPlaceholder: 'Maghanap ayon sa industriya o feature',
      styleLabel: 'Salain ayon sa estilo',
      allStyles: 'Lahat ng estilo',
      demoCountOne: 'demo ang nahanap',
      demoCountMany: 'demo ang nahanap',
      viewDemo: 'Tingnan ang Demo',
      empty: 'Walang demo na tumugma. Subukan ang ibang salita o piliin ang lahat ng estilo.',
      previewAlt: 'preview ng website',
    },
    about: {
      eyebrow: 'Tungkol sa JamsDevLocal',
      title: 'Maingat na ginawang website para sa mga lokal na negosyo.',
      heading: 'Malikhain at praktikal na katuwang sa web',
      description: 'Tinutulungan ng JamsDevLocal ang mga negosyo na magkaroon ng propesyonal na online presence gamit ang makabago, responsive, at madaling gamiting mga website.',
      approach: 'Paraan namin',
      values: [
        'Unawain ang negosyo at mga customer nito',
        'Gumawa ng malinaw na paraan para makipag-ugnayan',
        'Iangkop para sa mobile at desktop',
        'Panatilihing simple ang maintenance at turnover',
      ],
    },
    services: {
      eyebrow: 'Mga Serbisyo',
      title: 'Mula unang ideya hanggang pulidong website.',
      services: [
        { title: 'Pagbuo ng Website ng Negosyo', description: 'Kumpletong website na iniangkop sa brand, nilalaman, at mga layunin mo.' },
        { title: 'Pagpapabago ng Website', description: 'Pagandahin ang kasalukuyang website gamit ang mas malinaw na ayos at disenyo.' },
        { title: 'Pagbuo ng Landing Page', description: 'Mga pahinang nakatuon sa kampanya, produkto, serbisyo, o paglulunsad.' },
        { title: 'Responsive na Disenyo', description: 'Maayos na karanasan sa phone, tablet, at desktop.' },
        { title: 'Pagpapahusay ng UI/UX', description: 'Mas malinaw na nabigasyon, layout, form, at mga call to action.' },
        { title: 'Maintenance ng Website', description: 'Patuloy na update at praktikal na pagpapahusay pagkatapos ilunsad.' },
      ],
      projectEyebrow: 'Karaniwang proyekto',
      projectTitle: 'Malinaw na mga hakbang at pinagsasaluhang pasya.',
      projectDescription: 'Magkakaiba ang bawat proyekto. Pagkakasunduan muna ang saklaw, iskedyul, at mga ihahatid bago magsimula.',
      itemsTitle: 'Mga pag-uusapan',
      items: [
        'Ayos ng mga pahina at kailangang nilalaman',
        'Direksiyon ng disenyo at responsive na layout',
        'Pagbuo sa frontend at mga yugto ng pagsusuri',
        'Checklist sa paglulunsad at mga kailangan sa turnover',
      ],
      bannerEyebrow: 'May naiisip ka bang proyekto?',
      bannerTitle: 'Magplano tayo ng website na bagay sa negosyo mo.',
      startProject: 'Magsimula ng Proyekto',
      checklistLink: 'Maghanda gamit ang libreng checklist',
    },
    contact: {
      eyebrow: 'Magsimula ng Proyekto',
      title: 'Ano ang gusto mong magawa ng iyong website?',
      description: 'Ikuwento nang kaunti ang iyong proyekto at piliin ang paraan ng pakikipag-ugnayan na gusto mo.',
      email: 'Email',
      call: 'Tawagan',
      facebook: 'Mag-message sa Facebook',
      portfolio: 'Tingnan ang portfolio',
      name: 'Pangalan',
      namePlaceholder: 'Iyong pangalan',
      emailPlaceholder: 'ikaw@example.com',
      details: 'Mga detalye ng proyekto',
      detailsPlaceholder: 'Ano ang gusto mong ipagawa?',
      submit: 'Buksan ang Gmail Draft',
      gmailStatus: 'Handa nang i-email ang mensahe mo sa',
      gmailReview: 'Suriin ang draft at pindutin ang Send. Kung hindi bumukas ang Gmail, pumili:',
      gmailFallback: 'Buksan ang Gmail draft',
      emailAppFallback: 'Buksan sa email app',
    },
    faq: {
      eyebrow: 'Mga madalas itanong',
      title: 'Mga sagot bago tayo magsimula.',
      items: [
        { question: 'Ano ang kailangan ninyo para makapagsimula?', answer: 'Makakatulong ang maikling paglalarawan ng negosyo, mga layunin, contact details, at anumang logo, larawan, o teksto na mayroon ka. Gamitin ang checklist sa pagpaplano para tipunin ang mga detalye.' },
        { question: 'Paano ang proseso ng paggawa ng website?', answer: 'Uunawain muna natin ang mga customer at layunin mo, pagkakasunduan ang saklaw at disenyo, saka bubuuin at susuriin nang magkasama ang responsive na website bago ilunsad.' },
        { question: 'Puwede ba akong mag-request ng pagbabago habang ginagawa ito?', answer: 'Oo. Pag-uusapan ang mga yugto ng review bilang bahagi ng saklaw para makapagbigay ka ng feedback bago matapos ang proyekto.' },
        { question: 'Gagana ba ang website sa phone at tablet?', answer: 'Kasama sa serbisyo ang responsive na layout para umangkop ang mga pahina sa karaniwang phone, tablet, at desktop.' },
        { question: 'May suporta ba pagkatapos ilunsad?', answer: 'Maaaring pag-usapan at isama sa napagkasunduang saklaw ang suporta at maintenance pagkatapos ilunsad, ayon sa pangangailangan ng website mo.' },
      ],
    },
    checklist: {
      eyebrow: 'Libreng gabay sa pagpaplano',
      title: 'Checklist sa pagpaplano ng website',
      description: 'Ihanda ang mga detalyeng ito bago ang unang usapan tungkol sa website. Lagyan ng tsek ang mayroon ka, saka i-print o i-save bilang PDF.',
      print: 'I-print / I-save bilang PDF',
      printHint: 'Sa print dialog, piliin ang “I-save bilang PDF” para mag-download ng kopya.',
      sections: [
        {
          title: 'Tungkol sa negosyo',
          items: ['Pangalan at maikling paglalarawan ng negosyo', 'Pangunahing produkto o serbisyo', 'Mga lugar o komunidad na pinaglilingkuran', 'Ano ang kaibahan ng negosyo mo'],
        },
        {
          title: 'Mga customer at layunin',
          items: ['Para kanino ang website', 'Ano ang dapat gawin ng bisita (tumawag, mag-book, bumili, o magtanong)', 'Mga karaniwang tanong ng customer', 'Paano mo malalaman kung epektibo ang website'],
        },
        {
          title: 'Nilalaman at brand',
          items: ['Logo at kulay ng brand, kung mayroon', 'Mga larawang puwedeng gamitin', 'Teksto, detalye ng serbisyo, at contact information', 'Ilang website o estilong gusto mo'],
        },
        {
          title: 'Mga praktikal na detalye',
          items: ['Target na petsa o iskedyul ng paglulunsad', 'Domain at access sa kasalukuyang website, kung mayroon', 'Mga feature na kailangan (form, booking, mapa, o bayad)', 'Sino ang magre-review at mag-aapruba sa website'],
        },
      ],
    },
    notFound: {
      title: 'Hindi makita ang pahinang ito.',
      returnHome: 'Bumalik sa Home',
    },
    demos: {
      restaurant: {
        name: 'Restaurant at Cafe',
        description: 'Premium na karanasan sa kainan na may menu, gallery, at reservation.',
        style: 'Mainit na editorial',
        features: ['Pagsala ng menu', 'Reservation', 'Gallery'],
      },
      'real-estate': {
        name: 'Ahensiya ng Real Estate',
        description: 'Paghanap ng property para sa maingat na residential brokerage.',
        style: 'Marangyang brokerage',
        features: ['Paghahanap ng property', 'Mga filter', 'Mga inquiry'],
      },
      healthcare: {
        name: 'Pangangalagang Pangkalusugan at Dental',
        description: 'Kalmado at mapagkakatiwalaang karanasan para sa mga pasyente.',
        style: 'Payak na klinikal',
        features: ['Mga serbisyo', 'Mga doktor', 'Appointment'],
      },
      'beauty-salon': {
        name: 'Beauty Salon at Spa',
        description: 'Eleganteng karanasan sa serbisyo at booking para sa beauty brands.',
        style: 'Marahang karangyaan',
        features: ['Presyo ng serbisyo', 'Mga staff', 'Booking'],
      },
      construction: {
        name: 'Construction at Contractor',
        description: 'Matatag na portfolio at karanasan sa paghingi ng quote.',
        style: 'Makabagong industriyal',
        features: ['Mga proyekto', 'Proseso', 'Paghingi ng quote'],
      },
    },
  },
}
