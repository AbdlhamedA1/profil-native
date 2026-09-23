# Abdlhamed Abdlrady — Personal Portfolio Website

A bespoke personal portfolio website for **Abdlhamed Abdlrady**, Front-End Developer.

- **Role**: Front-End Developer
- **Tagline**: *Front-End Developer • Building modern web experiences*
- **Creative Direction**: Developer's Workshop × Digital Editorial × Personal Interactive
- **Core Mantra**: `BUILD → TEST → BREAK → FIX → SHIP`

---

## 1. Technical Stack

- **Markup**: Semantic HTML5 (landmarks, dialogs, micro-data)
- **Styling**: Tailwind CSS + Custom Workshop Design System (`css/styles.css`)
- **Scripting**: Vanilla JavaScript (Modular ES6 architecture)
- **Design Philosophy**: Permanent Dark-Only (`#0D1B2A`), intentional typography, authentic project storytelling, zero fake metrics.

---

## 2. Directory Structure

```
d:/Profil/
├── index.html                   # Semantic one-page portfolio layout
├── README.md                    # Documentation & maintenance guide
├── assets/
│   └── images/
│       ├── certificates/        # Formal certificates & diplomas
│       │   └── sef-academy-react-diploma.jpg
│       ├── profile/             # Profile visuals & deliberate placeholders
│       │   └── photo-placeholder.svg
│       └── projects/            # Real project screenshots
│           ├── icell-systems.png
│           ├── e-commerce.png
│           ├── e-commerce-adidas.png
│           ├── e-commerce-cart.png
│           ├── mustacchio.png
│           ├── personal-brand.png
│           └── previous-portfolio.png
├── css/
│   └── styles.css               # Workshop tokens, scrollbars, dialog styling
└── js/
    ├── data.js                  # Centralized structured data store (i18n-ready)
    ├── navigation.js            # Sticky header, scroll spy, accessible mobile menu
    ├── projects.js              # Editorial project rendering & spec modal viewer
    ├── terminal.js              # Minimal developer workshop typewriter terminal
    └── interactions.js          # Certificate dialog, clipboard copy, toast notifications
```

---

## 3. Verified Official Links

All links used in the website are verified and match the official link map:

### Portfolio Projects
- **iCell Systems**: `https://abdlhameda1.github.io/icell-Systems/`
- **E-Commerce**: `https://abdlhameda1.github.io/E-Commerce/`
- **Mustacchio**: `https://abdlhameda1.github.io/mustacchio/`
- **Previous Portfolio**: `https://abdlhameda1.github.io/Abdlhamed-profil/`

### Profiles & Freelance Channels
- **GitHub**: `https://github.com/AbdlhamedA1`
- **LinkedIn**: `https://linkedin.com/in/abdlhamed-abdlrady`
- **Mostaql**: `https://mostaql.com/u/Abdlhamed2004`
- **Nafezly**: `https://nafezly.com/u/Abdlhamed_Abdlrady`
- **Khamsat**: `https://khamsat.com/user/abdlhamed_a`
- **WhatsApp**: `https://wa.me/qr/DW2VJG5JJRINO1`
- **Email**: `mailto:abdalhamedabass@gmail.com`

---

## 4. Key Design Decisions

1. **Permanent Dark Identity**: Built strictly for `#0D1B2A` (Deep Navy) with `#2E7D32` (Forest Green), `#8BC34A` (Lime), and `#FFC107` (Surgical Amber Yellow accent). There is no theme switcher or light mode.
2. **Asymmetric Editorial Layouts**: Projects and sections are not repetitive identical cards. Each project has unique typography, metadata balance, browser bar frames, and an interactive specifications modal.
3. **Truthful Representation**: No fabricated companies, fake years of experience, fake customer counts, or arbitrary skill percentages (e.g. "React 98%").
4. **Future Internationalization (i18n)**: All content is stored in `js/data.js` under `PORTFOLIO_DATA.content.en`. Adding an Arabic (`ar`) version in the future only requires adding the corresponding language object and toggling `dir="rtl"` without refactoring JavaScript logic.
5. **Accessibility**: Native HTML5 `<dialog>` elements for modals with backdrop blur, full keyboard navigation (ESC key handling, focus trapping, focus restoration), and `prefers-reduced-motion` compliance.

---

## 5. Local Development & Preview

Because this is a vanilla HTML/CSS/JS project, you can preview it immediately:
- Simply open `index.html` in any modern web browser, OR
- Serve it using any local static server (e.g. `npx serve .` or VS Code Live Server).
