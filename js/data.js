/**
 * ABDLHAMED ABDLRADY — PORTFOLIO DATA ARCHITECTURE
 * 
 * Centralized, structured data store for the portfolio.
 * Designed with an i18n-ready schema to allow future Arabic (RTL) support
 * seamlessly without altering the core presentation logic.
 */

const PORTFOLIO_DATA = {
  currentLocale: 'en',
  supportedLocales: ['en'], // 'ar' can be added in future iterations

  links: {
    projects: {
      icellSystems: 'https://abdlhameda1.github.io/icell-Systems/',
      ecommerce: 'https://abdlhameda1.github.io/E-Commerce/',
      mustacchio: 'https://abdlhameda1.github.io/mustacchio/',
      portfolio: 'https://abdlhameda1.github.io/Abdlhamed-profil/'
    },
    social: {
      github: 'https://github.com/AbdlhamedA1',
      linkedin: 'https://linkedin.com/in/abdlhamed-abdlrady',
      email: 'mailto:abdalhamedabass@gmail.com',
      emailRaw: 'abdalhamedabass@gmail.com',
      whatsapp: 'https://wa.me/qr/DW2VJG5JJRINO1',
      mostaql: 'https://mostaql.com/u/Abdlhamed2004',
      nafezly: 'https://nafezly.com/u/Abdlhamed_Abdlrady',
      khamsat: 'https://khamsat.com/user/abdlhamed_a'
    }
  },

  content: {
    en: {
      meta: {
        name: 'Abdlhamed Abdlrady',
        role: 'Front-End Developer',
        tagline: 'Front-End Developer • Building modern web experiences',
        location: 'Cairo, Egypt',
        status: 'Available for projects & freelance',
        signature: 'BUILD → TEST → BREAK → FIX → SHIP'
      },

      hero: {
        eyebrow: 'FRONT-END DEVELOPER • CAIRO, EG',
        titleLine1: 'BUILDING',
        titleLine2: 'DIGITAL',
        titleLine3: 'EXPERIENCES',
        summary: 'I build modern web experiences with clean code, responsive layouts, and attention to the details that make interfaces feel right.',
        primaryCta: 'EXPLORE MY WORK',
        secondaryCta: "LET'S TALK",
        terminal: {
          whoami: 'abdlhamed',
          role: 'front-end developer',
          currently: ['building...', 'learning...', 'testing...'],
          stack: 'html5 • tailwind • vanilla js • react.js'
        },
        mantra: ['BUILD', 'TEST', 'BREAK', 'FIX', 'SHIP']
      },

      about: {
        sectionNum: '01 / ABOUT',
        headlineLines: [
          'I build interfaces.',
          'I test them.',
          'I break them.',
          'Then I make them better.'
        ],
        paragraphs: [
          "I'm Abdlhamed Abdlrady, a Front-End Developer focused on building modern, responsive and user-friendly web experiences. I enjoy turning ideas into interfaces, working with modern front-end technologies, and continuously improving how things look, behave, and feel.",
          "My development approach is grounded in the practical reality of how people interact with websites: semantic markup for structure, clean CSS for responsive fluidity, and purposeful JavaScript for interactive clarity without bloated dependencies."
        ],
        stats: [
          { label: 'DISCIPLINE', value: 'Front-End Development' },
          { label: 'WORKFLOW', value: 'Mobile-First & Clean Code' },
          { label: 'STATUS', value: 'Available for Select Projects' }
        ]
      },

      philosophy: {
        badge: 'ENGINEERING PRINCIPLES',
        title: 'HOW I APPROACH WORK',
        subtitle: 'The cyclical process that turns initial wireframes into robust, reliable web experiences.',
        steps: [
          {
            num: '01',
            tag: 'BUILD',
            title: 'Turning ideas into interfaces',
            desc: 'Structuring semantic HTML5, styling with disciplined layout tokens, and translating designs into accessible, scalable code.'
          },
          {
            num: '02',
            tag: 'TEST',
            title: 'Checking behavior and usability',
            desc: 'Verifying responsive adaptation across mobile, tablet, and widescreen viewports, checking touch targets, and testing layout resilience.'
          },
          {
            num: '03',
            tag: 'BREAK',
            title: 'Finding the weak points',
            desc: 'Intentionally stressing interfaces: extreme screen sizes, font resizing, slow connections, and edge-case inputs to catch breakage before users do.'
          },
          {
            num: '04',
            tag: 'FIX',
            title: 'Improving implementation and feel',
            desc: 'Refactoring bottlenecks, refining micro-interactions, polishing visual spacing, and ensuring keyboard accessibility.'
          },
          {
            num: '05',
            tag: 'SHIP',
            title: 'Deploying with confidence',
            desc: 'Publishing optimized, production-ready code with clean git hygiene and straightforward maintainability.'
          }
        ]
      },

      projects: [
        {
          id: 'icell-systems',
          num: '01',
          title: 'iCell Systems',
          category: 'Business Website / Solar Energy',
          shortDesc: 'A professional business website created for a solar energy company, designed to communicate its services, showcase real installation work, and make it easier for potential clients to get in touch.',
          fullDesc: 'A professional business website created for a solar energy company, designed to communicate its services, showcase real installation work, and make it easier for potential clients to get in touch. The website combines a strong visual presentation with structured service sections, project showcases, FAQs, contact options, and a custom proposal request flow.',
          role: 'Front-End Development',
          technology: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'WhatsApp Integration'],
          focus: ['Business Website', 'Responsive Design', 'User Experience', 'Lead Generation'],
          image: 'assets/images/projects/icell-systems.png',
          liveUrl: 'https://abdlhameda1.github.io/icell-Systems/',
          githubUrl: 'https://github.com/AbdlhamedA1',
          gallery: [
            'assets/images/projects/icell-systems.png'
          ],
          highlights: [
            'Modular service presentation showcasing real commercial and residential solar installations',
            'Direct WhatsApp lead generation integration for rapid proposal requests',
            'Fully responsive navigation and information hierarchy tested across mobile devices'
          ]
        },
        {
          id: 'e-commerce',
          num: '02',
          title: 'E-Commerce',
          category: 'E-Commerce Front-End',
          shortDesc: 'A front-end e-commerce experience designed to simulate a modern online footwear store, with a focus on product discovery and a smooth shopping experience.',
          fullDesc: 'A front-end e-commerce experience designed to simulate a modern online footwear store, with a focus on product discovery and a smooth shopping experience. The interface includes product categories, featured collections, new arrivals, product cards, promotional sections, customer feedback, and responsive layouts.',
          role: 'Front-End Development',
          technology: ['HTML5', 'CSS3', 'JavaScript'],
          focus: ['E-Commerce UI', 'Product Presentation', 'Responsive Design', 'User Experience'],
          image: 'assets/images/projects/e-commerce.png',
          liveUrl: 'https://abdlhameda1.github.io/E-Commerce/',
          githubUrl: 'https://github.com/AbdlhamedA1',
          gallery: [
            'assets/images/projects/e-commerce.png',
            'assets/images/projects/e-commerce-adidas.png',
            'assets/images/projects/e-commerce-cart.png'
          ],
          highlights: [
            'High-conversion product card layout with clear pricing, tags, and action triggers',
            'Interactive shopping cart drawer and quick-view components built with vanilla JavaScript',
            'Modern footwear collection layout optimized for high-density mobile displays'
          ],
          isDemo: true,
          note: 'This is a front-end demo project built to explore store UX, cart behaviors, and responsive product catalog flows.'
        },
        {
          id: 'mustacchio',
          num: '03',
          title: 'Mustacchio',
          category: 'Responsive Editorial Website',
          shortDesc: 'A visually focused responsive website built around a strong editorial-style layout and character-driven content.',
          fullDesc: 'A visually focused responsive website built around a strong editorial-style layout and character-driven content. The project explores how typography, imagery, spacing, and responsive layouts can work together to create a more engaging browsing experience across different screen sizes.',
          role: 'Front-End Development',
          technology: ['HTML5', 'CSS3', 'JavaScript'],
          focus: ['Responsive Design', 'Layout', 'Visual Presentation', 'UI Development'],
          image: 'assets/images/projects/mustacchio.png',
          liveUrl: 'https://abdlhameda1.github.io/mustacchio/',
          githubUrl: 'https://github.com/AbdlhamedA1',
          gallery: [
            'assets/images/projects/mustacchio.png'
          ],
          highlights: [
            'Distinctive high-contrast monochrome editorial layout with bold headline typography',
            'Carefully tuned whitespace and section rhythm to maintain visual interest across viewports',
            'Pure CSS responsive grid implementation eliminating horizontal reflow issues'
          ]
        },
        {
          id: 'adidas-landing',
          num: '04',
          title: 'Adidas Landing Page',
          category: 'Landing Page',
          shortDesc: 'An Adidas-inspired responsive landing page built with HTML5 and CSS3 as part of front-end development training.',
          fullDesc: 'An Adidas-inspired responsive landing page built with HTML5 and CSS3 as part of front-end development training. It uses a structured page layout with modern CSS styling to create a clean, visually engaging interface, and applies responsive design techniques for consistent presentation across different screen sizes.',
          role: 'Front-End Development',
          technology: ['HTML5', 'CSS3'],
          focus: ['Landing Page', 'Responsive Design', 'CSS Styling'],
          image: 'assets/images/projects/adidas-landing.png',
          liveUrl: 'https://abdlhameda1.github.io/project-1-new/',
          githubUrl: 'https://github.com/AbdlhamedA1',
          gallery: [
            'assets/images/projects/adidas-landing.png'
          ],
          highlights: [
            'Structured landing page layout with modern CSS styling',
            'Responsive design techniques for consistent presentation across screen sizes',
            'Built as part of front-end development training'
          ],
          isDemo: true,
          note: 'This is a front-end practice project inspired by the Adidas brand, built for training purposes. It is not affiliated with Adidas.'
        },
        {
          id: 'abdlhamed-portfolio',
          num: '05',
          title: 'Abdlhamed Portfolio',
          category: 'Personal Portfolio',
          shortDesc: 'A personal portfolio website designed to showcase my journey, front-end skills, and selected web projects through a clean and responsive interface.',
          fullDesc: 'A personal portfolio website designed to showcase my journey, front-end skills, and selected web projects through a clean and responsive interface. The project focuses on presenting my work in a simple and organized way while keeping the experience responsive across different screen sizes.',
          role: 'Front-End Development',
          technology: ['HTML5', 'CSS3', 'JavaScript'],
          focus: ['Personal Branding', 'Responsive Design', 'Front-End Development'],
          image: 'assets/images/projects/previous-portfolio.png',
          liveUrl: 'https://abdlhameda1.github.io/Abdlhamed-profil/',
          githubUrl: 'https://github.com/AbdlhamedA1',
          gallery: [
            'assets/images/projects/previous-portfolio.png'
          ],
          highlights: [
            'Key milestone establishing my online presence and project presentation standards',
            'Interactive project listings and responsive navigation menu',
            'Clean dark palette foundations serving as the precursor to this workshop edition'
          ]
        }
      ],

      toolbox: {
        sectionNum: '03 / TOOLBOX',
        title: 'TECHNICAL ARSENAL',
        subtitle: 'Tools and technologies I actively use to construct, test, and ship responsive front-end interfaces. Honest proficiencies without arbitrary percentage bars.',
        categories: [
          {
            title: 'FRONT-END CORE',
            description: 'Core web standards and interactive scripting frameworks.',
            skills: ['HTML5', 'CSS3', 'JavaScript ES6+', 'TypeScript', 'React.js']
          },
          {
            title: 'STYLING & ARCHITECTURE',
            description: 'Modern CSS toolchains, preprocessors, and responsive design systems.',
            skills: ['Tailwind CSS', 'Bootstrap', 'Sass / SCSS', 'Responsive Web Design', 'CSS Grid & Flexbox', 'Framer Motion', 'UI/UX']
          },
          {
            title: 'DEVELOPER TOOLS',
            description: 'Version control, package managers, and development runtime.',
            skills: ['Git', 'GitHub', 'npm', 'Vite', 'VS Code', 'Chrome DevTools']
          },
          {
            title: 'APIS & DATA',
            description: 'Connecting front-ends to remote services and asynchronous APIs.',
            skills: ['REST APIs', 'Fetch API', 'Axios']
          },
          {
            title: 'CURRENTLY EXPLORING',
            description: 'Active learning trajectory and adjacent technical disciplines.',
            skills: ['React Router', 'React Hooks', 'Next.js', 'Node.js', 'NestJS', 'MongoDB', 'Software Testing', 'SQL Server', 'Java', 'Cybersecurity', 'AI', 'Data Analysis']
          }
        ]
      },

      services: {
        sectionNum: 'SERVICES',
        title: 'WHAT I BUILD',
        subtitle: 'Practical front-end engineering services for businesses, agencies, and individual clients.',
        items: [
          {
            num: '01',
            title: 'Front-End Website Development',
            desc: 'Modern responsive websites using semantic HTML, CSS, modern JavaScript, and clean front-end practices built for speed and longevity.'
          },
          {
            num: '02',
            title: 'Business & Landing Pages',
            desc: 'Professional landing pages and business websites focused on clear presentation, responsive design, and direct lead generation.'
          },
          {
            num: '03',
            title: 'UI Implementation',
            desc: 'Turning approved Figma, Adobe XD, or custom design mockups into pixel-accurate, fully responsive front-end interfaces.'
          },
          {
            num: '04',
            title: 'Website Improvements',
            desc: 'Refactoring existing layouts, fixing responsive bugs, improving usability, and solving front-end performance bottlenecks.'
          }
        ]
      },

      journey: {
        sectionNum: '04 / JOURNEY',
        title: 'LEARNING & TRAINING TIMELINE',
        subtitle: 'Factual training milestones, formal diplomas, and active learning initiatives.',
        milestones: [
          {
            period: '2026 — Present',
            institution: 'Digital Egypt Pioneers Initiative (DEPI)',
            track: 'Front-End MERN Stack Training',
            desc: 'Comprehensive governmental scholarship focusing on modern full-stack JavaScript foundations with deep emphasis on React and modern development ecosystems.',
            isCurrent: true
          },
          {
            period: 'Jul — Aug 2026',
            institution: 'Information Technology Institute (ITI)',
            track: 'Web Development Using React JS (Summer Course, Sohag Branch)',
            desc: 'Intensive 144-hour summer course (12 July to 13 August 2026) covering HTML5, Bootstrap, ES.Next, React JS, client-side technologies, freelancing fundamentals, and generative AI, AI agents and workflow automation.',
            hasCertificate: true,
            certificateImage: 'assets/images/certificates/iti-react-web-development-summer-course.jpg',
            isCurrent: false
          },
          {
            period: '2026',
            institution: 'SEF Academy',
            track: 'Front-end Web Development Diploma (React JS)',
            desc: 'Graduated with high honors (Score: 97.63% over 5 months). Verification certificate available for review.',
            hasCertificate: true,
            certificateImage: 'assets/images/certificates/sef-academy-react-diploma.jpg',
            isCurrent: false
          },
          {
            period: 'Sep 2025',
            institution: 'Microsoft',
            track: 'Microsoft Certified: Security, Compliance, and Identity Fundamentals',
            desc: 'Earned on 11 September 2025 by passing the SC-900 exam with 840 out of 1000 (required: 700). Skills measured: security, compliance, and identity concepts; Microsoft Entra capabilities; Microsoft security solutions; and Microsoft compliance solutions.',
            hasCertificate: true,
            certificateImage: 'assets/images/certificates/microsoft-certified-sc-900.jpg',
            isCurrent: false
          },
          {
            period: 'Aug — Sep 2025',
            institution: 'Information Technology Institute (ITI)',
            track: 'UI/UX Development (Summer Course, Sohag Branch)',
            desc: '120-hour summer course (12 August to 10 September 2025) covering HTML/CSS, HTML5, JavaScript fundamentals, responsive web design, Illustrator, Photoshop, introduction to UI/UX, and Figma.',
            hasCertificate: true,
            certificateImage: 'assets/images/certificates/iti-uiux-development-summer-course.jpg',
            isCurrent: false
          },
          {
            period: 'May 2025',
            institution: 'Cisco Networking Academy',
            track: 'CCNA: Introduction to Networks',
            desc: 'Course-completion certificate for CCNA: Introduction to Networks, delivered through the Cisco Networking Academy program by MOHE 26 - Egyptian E-Learning University. Completed 10 May 2025.',
            hasCertificate: true,
            certificateImage: 'assets/images/certificates/cisco-ccna-introduction-to-networks.png',
            isCurrent: false
          }
        ]
      },

      currently: {
        title: 'CURRENTLY IN THE WORKSHOP',
        subtitle: 'A transparent view into my daily focus and professional development.',
        areas: [
          {
            tag: 'BUILDING',
            title: 'Real-World Interfaces',
            desc: 'Crafting responsive client websites and personal interactive tools with clean markup and zero framework bloat.'
          },
          {
            tag: 'LEARNING',
            title: 'Advanced React & Next.js',
            desc: 'Deepening proficiency in React Router, state hooks, server rendering concepts, and scalable API architecture.'
          },
          {
            tag: 'TESTING',
            title: 'Quality & Defect Analysis',
            desc: 'Studying structured software testing principles to proactively identify, report, and eliminate layout and logic flaws.'
          },
          {
            tag: 'EXPLORING',
            title: 'Frontier Technologies',
            desc: 'Investigating practical AI workflows, data analysis basics, and core cybersecurity principles for robust web systems.'
          }
        ]
      },

      freelance: {
        badge: 'OPEN FOR WORK',
        title: 'WORK WITH ME',
        lead: 'Available for freelance projects, business website development, and UI implementation.',
        desc: 'I collaborate through established regional freelance marketplaces as well as direct professional communication. Reach out on your preferred channel for quotes or consultations.',
        platforms: [
          {
            name: 'WhatsApp Direct',
            role: 'Instant discussion & project inquiry',
            url: 'https://wa.me/qr/DW2VJG5JJRINO1',
            badge: 'Fastest Response',
            isPrimary: true
          },
          {
            name: 'Mostaql',
            role: 'Arab world leading freelance platform',
            url: 'https://mostaql.com/u/Abdlhamed2004',
            badge: 'Verified Profile'
          },
          {
            name: 'Nafezly',
            role: 'Direct escrow project management',
            url: 'https://nafezly.com/u/Abdlhamed_Abdlrady',
            badge: 'Verified Profile'
          },
          {
            name: 'Khamsat',
            role: 'Micro-services and focused deliverables',
            url: 'https://khamsat.com/user/abdlhamed_a',
            badge: 'Micro Services'
          }
        ]
      },

      contact: {
        sectionNum: '05 / CONTACT',
        headline: 'HAVE AN IDEA?',
        subheadline: "Let's build something useful together.",
        desc: 'Have a project in mind, need a modern website, or want to discuss a front-end collaboration? Get in touch directly.',
        email: 'abdalhamedabass@gmail.com',
        emailLink: 'mailto:abdalhamedabass@gmail.com',
        whatsappLink: 'https://wa.me/qr/DW2VJG5JJRINO1',
        actions: {
          whatsappText: 'MESSAGE ON WHATSAPP',
          emailText: 'SEND AN EMAIL',
          copyEmail: 'COPY EMAIL ADDRESS'
        }
      },

      footer: {
        mantra: 'BUILD. TEST. BREAK. FIX. SHIP.',
        copyright: '© 2026 Abdlhamed Abdlrady',
        madeWith: 'Made with HTML • Tailwind CSS • Vanilla JavaScript',
        links: [
          { label: 'GitHub', url: 'https://github.com/AbdlhamedA1' },
          { label: 'LinkedIn', url: 'https://linkedin.com/in/abdlhamed-abdlrady' },
          { label: 'WhatsApp', url: 'https://wa.me/qr/DW2VJG5JJRINO1' },
          { label: 'Mostaql', url: 'https://mostaql.com/u/Abdlhamed2004' },
          { label: 'Nafezly', url: 'https://nafezly.com/u/Abdlhamed_Abdlrady' },
          { label: 'Khamsat', url: 'https://khamsat.com/user/abdlhamed_a' }
        ]
      }
    }
  }
};

// Export to window for global access across scripts
window.PORTFOLIO_DATA = PORTFOLIO_DATA;
