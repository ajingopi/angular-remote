export type Language = 'EN' | 'DE';

export interface ProjectItem {
  title: string;
  company: string;
  role: string;
  desc: string;
  stack: readonly string[];
}

export interface ProjectsTranslation {
  projectsTitle: string;
  projectsDesc: string;
  projects: readonly ProjectItem[];
}

export const PROJECTS_TRANSLATIONS: Record<Language, ProjectsTranslation> = {
  EN: {
    projectsTitle: 'Featured Projects & Case Studies',
    projectsDesc:
      "These projects highlight my journey through leading teams at Bridge Global and IQness, focusing on scalable React architectures, mentored development workflows, and a 'test-first' methodology to ensure enterprise-grade reliability.",
    projects: [
      {
        title: 'Portfolio',
        company: 'Personal Project',
        role: 'Architect & Developer',
        desc: 'Architected this portfolio as a React host with federated Vue 3 (Vuetify) and Angular 22 (NgRx, Angular Material, zoneless signals) remotes using Module Federation. Includes a host-driven EN/DE store bridge for dynamic language updates, separate build/deployment targets, and ESLint, Prettier, TypeScript, Husky hooks, and GitHub Actions automating quality gates.',
        stack: [
          'Vite',
          'Module Federation',
          'TypeScript',
          'React',
          'Tailwind CSS',
          'Vue 3',
          'Vuetify',
          'Angular 22',
          'Angular Material',
          'NgRx',
          'Husky',
        ],
      },
      {
        title: 'Turtle, Vamana & Workwell Dashboards',
        company: 'IQness Technologies',
        role: 'Frontend Architect',
        desc: 'Workplace management platforms with unified dashboards and visitor tracking. Leading frontend architecture for data-driven web application in React and Next.js, I built reusable starter foundations and scalable component libraries with TypeScript, Redux Toolkit, Tailwind CSS, Material UI, and SCSS, while enforcing code health through structured code reviews, automated ESLint and pre-commit checks, unit testing, and mentoring developers.',
        stack: [
          'Next.js',
          'Vite',
          'React',
          'Redux Toolkit',
          'Tailwind CSS',
          'MUI',
          'Radix UI',
          'Jest',
        ],
      },
      {
        title: 'Sessionly',
        company: 'Bridge Global',
        role: 'Senior Frontend Developer',
        desc: 'An event booking and ticketing platform for live experiences. Working across Vue, Nuxt, and modern frontend stacks, I built responsive, data-intensive interfaces and scalable UI architectures while partnering with designers, backend engineers, and clients, helping choose suitable tools, and supporting API alignment and cross-stack troubleshooting in agile, remote, and hybrid teams.',
        stack: ['Nuxt', 'Vue', 'Vuex', 'i18n'],
      },
      {
        title: 'Valency Retail ERP',
        company: 'Bridge Global',
        role: 'Senior Frontend Developer',
        desc: 'B2B ERP software for retail operators, I set up the Angular 7 frontend architecture from scratch, configured reactive store patterns with NgRx, implemented JWT authentication with token-refresh flows, resolved early ecosystem and plugin bottlenecks, and collaborated directly with clients to turn requirements into wireframes and keep the team aligned.',
        stack: ['Angular 7', 'NgRx', 'RxJS', 'Kendo UI'],
      },
    ],
  },
  DE: {
    projectsTitle: 'Ausgewählte Projekte & Fallstudien',
    projectsDesc:
      "Diese Projekte heben meine Reise durch die Führung von Teams bei Bridge Global und IQness hervor, mit Fokus auf skalierbare React-Architekturen, betreute Entwicklungsworkflows und einer 'test-first'-Methodologie zur Sicherstellung von Enterprise-Grade-Reliabilität.",
    projects: [
      {
        title: 'Portfolio',
        company: 'Persönliches Projekt',
        role: 'Architekt & Entwickler',
        desc: 'Konzipierte diese Portfolio-Site als React-Host mit föderierten Vue-3- (Vuetify) und Angular-22-Remotes (NgRx, Angular Material, zoneless Signals) auf Basis von Module Federation. Inklusive Host-gesteuerter EN/DE-Store-Bridge für dynamische Sprachwechsel, getrennter Build-/Deployment-Ziele sowie ESLint, Prettier, TypeScript, Husky-Hooks und GitHub Actions zur Automatisierung der Codequalität.',
        stack: [
          'Vite',
          'Module Federation',
          'TypeScript',
          'React',
          'Tailwind CSS',
          'Vue 3',
          'Vuetify',
          'Angular 22',
          'Angular Material',
          'NgRx',
          'Husky',
        ],
      },
      {
        title: 'Turtle, Vamana & Workwell Dashboards',
        company: 'IQness Technologies',
        role: 'Frontend-Architekt',
        desc: 'Plattformen für das Workplace-Management mit einheitlichen Dashboards und Besucherverfolgung. Als verantwortlicher Frontend-Architekt für eine datenintensive Webanwendung auf Basis von React und Next.js entwickelte ich wiederverwendbare Starter-Grundlagen sowie skalierbare Komponentenbibliotheken mit TypeScript, Redux Toolkit, Tailwind CSS, Material UI und SCSS. Gleichzeitig sicherte ich die langfristige Codequalität durch strukturierte Code-Reviews, automatisierte ESLint- und Pre-Commit-Prüfungen, Unit-Tests sowie das Mentoring von Entwicklern.',
        stack: [
          'Next.js',
          'Vite',
          'React',
          'Redux Toolkit',
          'Tailwind CSS',
          'MUI',
          'Radix UI',
          'Jest',
        ],
      },
      {
        title: 'Sessionly',
        company: 'Bridge Global',
        role: 'Senior Frontend Developer',
        desc: 'Eine Event-Buchungs- und Ticketing-Plattform für Live-Erlebnisse. Durch meine Arbeit mit Vue, Nuxt und modernen Frontend-Stacks entwickelte ich responsive, datenintensive Benutzeroberflächen und skalierbare UI-Architekturen. Dabei arbeitete ich eng mit Designern, Backend-Entwicklern und Kunden zusammen, unterstützte bei der Auswahl geeigneter Tools und sorgte in agilen, Remote- und hybriden Teams für eine reibungslose API-Abstimmung sowie die systemübergreifende Fehlerbehebung.',
        stack: ['Nuxt', 'Vue', 'Vuex', 'i18n'],
      },
      {
        title: 'Valency Retail ERP',
        company: 'Bridge Global',
        role: 'Senior Frontend Developer',
        desc: 'B2B-ERP-Software für Einzelhandelsbetreiber. Ich baute die Angular-7-Frontend-Architektur von Grund auf neu auf, konfigurierte reaktive Store-Muster mit NgRx, implementierte eine JWT-Authentifizierung inklusive Token-Refresh-Abläufen und löste frühe Engpässe im Ökosystem sowie bei Plugins. Zudem arbeitete ich direkt mit Kunden zusammen, um Anforderungen in Wireframes zu übersetzen und das Team auf einem gemeinsamen Kurs zu halten.',
        stack: ['Angular 7', 'NGXS', 'RxJS', 'Kendo UI'],
      },
    ],
  },
};
