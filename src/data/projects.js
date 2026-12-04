/**
 * Selected work. Every claim here is checked against the CV (Dec 2026), the public repositories,
 * or the live sites. Client names are public (each client's site is live); no private data is shown.
 */

export const projects = [
  {
    id: 'lucchi',
    title: 'Lucchi Furniture',
    kind: 'Catalogue website with CMS',
    context: 'Client project at Creative Marketing Solutions',
    year: '2026',
    role: 'Built the website and set up its CMS',
    summary:
      'An online catalogue for a Cairo furniture showroom that the showroom’s own team updates, without asking a developer.',
    problem:
      'The showroom wanted its collections online with real product pages, and wanted to add pieces, change prices and edit page text itself after handover.',
    built: [
      'A responsive catalogue with collection pages, product pages with image galleries, a scroll-linked video hero and WhatsApp contact.',
      'Sanity Studio content types for pieces, collections, the home, about and contact pages and site settings, including optional prices and discounts per piece.',
      'Contact details that only appear on the site once the client marks them as confirmed in the CMS.',
    ],
    decisions: [
      'Content is pulled from Sanity at build time into a JSON snapshot, so the browser never calls the CMS. If Sanity is unreachable, the build still succeeds from the last snapshot.',
      'A Sanity webhook calls a Vercel deploy hook, so a published edit goes live on its own. The webhook is filtered to content types, so uploading an image does not start a deployment.',
    ],
    stack: ['React', 'Vite', 'Framer Motion', 'Sanity', 'Vercel'],
    live: 'https://lucchi-eg.com/',
    repo: 'https://github.com/CreativeDevTeam1/lucchi-website',
    image: '/projects/lucchi/home-1600.jpg',
    imageAlt: 'Lucchi Furniture home page: a living room with a curved sofa under the headline Timeless furniture, thoughtfully made',
    imageWidth: 800,
    imageHeight: 500,
  },
  {
    id: 'omraa',
    title: 'Omraa Al Qomash',
    kind: 'Bilingual brand website',
    context: 'Client project at Creative Marketing Solutions',
    year: '2026',
    role: 'Designed the interface and built the website',
    summary:
      'A brand website in Arabic and English for an Egyptian upholstery fabric manufacturer, with Arabic as the default language.',
    problem:
      'The manufacturer needed a website that presents its fabrics to trade buyers in both languages and that its staff can edit without touching code.',
    built: [
      'The interface, designed in Figma from the client’s brand guide, then built as Home, About and Contact pages in Arabic and English with language-based routing and a language switch in the header.',
      'Animated video hero sections and an auto-scrolling product carousel.',
      'A Sanity content model holding all 246 text entries and the product range, with Arabic and English fields side by side.',
    ],
    decisions: [
      'The site ships with a content snapshot taken at build time and then loads live updates from the Sanity CDN, so edits appear without a redeploy and the site still renders if Sanity is down.',
      'Videos are served from the site itself rather than from Sanity, to keep the CMS’s bandwidth costs low.',
      'Arabic typography was tuned separately from English: line height, the Arabic question mark and right-to-left layout.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'GSAP', 'Sanity', 'Vercel'],
    live: 'https://omraa-alqomash.vercel.app/',
    repo: 'https://github.com/CreativeDevTeam1/omraa-alqomash',
    image: '/projects/omraa/home-1600.jpg',
    imageAlt: 'Omraa Al Qomash home page: a length of fabric flowing across the screen behind the company name',
    imageWidth: 800,
    imageHeight: 500,
  },
  {
    id: 'novera',
    title: 'Novera',
    kind: 'Bilingual beauty e-commerce platform',
    context: 'Independent project, in development',
    year: '2026',
    role: 'Architecture, frontend and API',
    summary:
      'An Arabic-first beauty store with an English version, built as a React web app and a Laravel API in one repository.',
    problem:
      'A beauty shop that works properly right-to-left needs more than a translated template: catalogue, accounts, checkout and an admin team all have to work in both languages.',
    built: [
      'A bilingual storefront with full RTL support, cart, checkout and user accounts.',
      'A Laravel 11 REST API with Sanctum authentication and role-based permissions for staff.',
      'A Filament admin panel for products, categories, orders, coupons and promotions, shipping zones, page content, and staff roles and permissions.',
    ],
    decisions: [
      'The architecture is written down before the code: eight architecture decision records cover the stack, the monorepo layout, authentication guards and how the planned recommendation features are kept separate from the store.',
      'PostgreSQL and Redis were chosen in those records, with the pgvector extension reserved for the product recommendation layer planned next.',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Laravel 11', 'Filament', 'PostgreSQL', 'Redis'],
    live: null,
    repo: 'https://github.com/tasbeehmamdouh/novera-beauty',
    status: 'Not deployed yet. The code and the architecture records are public on GitHub.',
    image: '/projects/novera/landing-1600.jpg',
    imageAlt: 'Novera landing page in Arabic, running locally',
    imageWidth: 1600,
    imageHeight: 885,
  },
  {
    id: 'creatives',
    title: 'Creatives agency website',
    kind: 'Company website rebuild',
    context: 'In-house project at Creative Marketing Solutions',
    year: '2026',
    role: 'Built the new website',
    summary:
      'A rebuild of the agency’s own website, with a page for every client project. The new version is in review before launch.',
    problem:
      'The agency wanted to replace its current website with a new design chosen by the team lead, while the existing site stays live until the new one is approved.',
    built: [
      'The new site in Next.js and TypeScript: video hero, client logo strip, and a projects carousel that opens a page for each project with its brief, the agency’s role and media.',
    ],
    decisions: [
      'The Sanity content for the new site lives in a separate dataset, so restructuring it cannot break the website that is currently live.',
      'Each change is deployed as a Vercel preview for review before anything reaches the real domain.',
    ],
    stack: ['Next.js', 'TypeScript', 'Sanity', 'Vercel'],
    live: 'https://creatives-redesign.vercel.app/',
    liveLabel: 'Open the preview',
    repo: null,
    image: '/projects/creative/home-1600.jpg',
    imageAlt: 'Creatives home page: a video hero under the headline The bridge that connects professionalism',
    imageWidth: 800,
    imageHeight: 500,
  },
];

export function getProject(id) {
  return projects.find((project) => project.id === id) ?? null;
}

export function projectPath(id) {
  return `/work/${id}`;
}
