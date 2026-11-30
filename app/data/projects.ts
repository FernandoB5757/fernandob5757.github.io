import type { Project } from '@@/shared/types/project'


export const projects: Project[] = [
  {
    id: 'reward_points',
    image: {
      src: '/images/projects/reward_points.webp',
      alt: 'landing page reward points',
      width: 1904,
      height: 1000
    },
    url: 'https://rewardpoints.com.mx',
    technologies: [
        'laravel',
        'php',
        'filament',
        'livewire',
        'vuejs',
        'inertia',
        'typescript',
        'tailwindcss',
        'mariadb',
        'redis',
        'reverb',
        'docker'
      ],
    highlights: [
      'SaaS multi-tenant B2B por subdominio',
      'Pases en Apple Wallet y Google Wallet',
      'Suscripciones recurrentes con Mercado Pago',
      'OAuth con Google y Apple',
      'Configurador visual de tarjetas',
      'Panel de mostrador con escáner QR',
      'Login sin contraseña con OTP y magic link',
      'Tiempo real con Laravel Reverb',
      '+3,800 pruebas automatizadas'
    ],
    patterns: ['Domain-Driven Design', 'Clean Architecture', 'Ports & Adapters', 'Use Cases', 'Domain Events', 'DTO', 'Value Object', 'Repository Pattern'],
    date: {
      start: '2026-04',
      isCurrent: true
    },
    meta: {
      keywords: ['loyalty', 'saas', 'multi-tenant', 'laravel', 'filament', 'inertia', 'apple wallet', 'google wallet', 'mercadopago', 'oauth', 'pest']
    }
  },

  {
    id: 'mimo',
    image: {
      src: '/images/projects/mimo.webp',
      alt: 'landing page mimo',
      width: 1922,
      height: 932
    },
    url: 'https://www.hondamotoscomoto.mx',
    technologies: [
        'laravel',
        'php',
        'javascript',
        'typescript',
        'tailwindcss',
        'alpinejs',
        'redis',
        'meilisearch'
      ],
    highlights: ['CRM con gestión de leads encriptados', 'Multi-sitio dinámico por dominio', 'Búsqueda con Meilisearch', 'Sistema de roles multi-nivel'],
    patterns: ['Repository Pattern', 'Decorator Pattern', 'DTO', 'Value Object'],
    date: {
      start: '2024-04',
      end: '2025-04',
      isCurrent: true
    },
    meta: {
      keywords: ['motorcycles', 'php','laravel', 'honda', 'motos']
    }
  },

  {
    id: 'ekar',
    image: {
      src: '/images/projects/ekar.webp',
      alt: 'landing page ekar de gas',
      width: 1851,
      height: 967
    },
    url: 'https://www.ekardegas.mx',
    technologies: [
        'laravel',
        'php',
        'javascript',
        'typescript',
        'tailwindcss',
        'alpinejs',
        'filament',
      ],
    highlights: ['Integración directa con SAP vía XML', 'Checkout completo con Mercado Pago', 'Paquetería propia para carrito', 'E-commerce a medida'],
    patterns: ['Service Layer', 'Package Architecture'],
    date: {
      start: '2024-04',
      end: '2025-04',
      isCurrent: true
    },
    meta: {
      keywords: ['e-commerce', 'php','laravel','mercadopago','sap','xml','packages']
    }
  },

  {
    id: 'tubin',
    image: {
      src: '/images/projects/tubin.webp',
      alt: 'landing page tubin ecommerce',
      width: 1852,
      height: 967
    },
    url: 'https://www.tubin.com.mx',
    technologies: [
        'laravel',
        'php',
        'javascript',
        'typescript',
        'tailwindcss',
        'alpinejs',
        'filament'
      ],
    highlights: ['Conexión con Oracle vía APIs', 'Liderazgo de equipo', 'Deploys a entornos de pruebas', 'Reuniones directas con cliente'],
    patterns: ['Strategy Pattern'],
    date: {
      start: '2024-08',
      isCurrent: true
    },
    meta: {
      keywords: ['ecommerce', 'php','laravel','oracle','strategy pattern']
    }
  },

  {
    id: 'solarudg',
    image: {
      src: '/images/projects/solarudg.webp',
      alt: 'panel administrativo solar udg',
      width: 1890,
      height: 865
    },
    technologies: [
        'laravel',
        'php',
        'javascript',
        'chartjs',
        'livewire',
        'alpinejs',
        'tailwindcss'
      ],
    highlights: ['Monitoreo de paneles fotovoltaicos UDG', 'Gráficas dinámicas con Chart.js', 'Procesamiento de archivos CFE', 'Reportes de ahorro energético'],
    patterns: ['API Integration', 'Data Processing'],
    date: {
      start: '2022-11',
      end: '2023-04'
    },
    meta: {
      keywords: ['php','laravel','chartjs','api','udg','solar']
    }
  },

  {
    id: 'jb_refacciones',
    image: {
      src: '/images/projects/jb_refacciones.webp',
      alt: 'menu jb_refacciones',
      width: 1923,
      height: 1012
    },
    technologies: [
        '.NET',
        '.NET Desktop',
        'C#'
      ],
    highlights: ['App de escritorio desde cero', 'Punto de venta completo', 'Control de stock', 'Relación autopartes-vehículos'],
    date: {
      start: '2021-06',
      end: '2023-08'
    },
    meta: {
      keywords: []
    }
  },

  {
    id: 'portfolio',
    image: {
      src: '/images/projects/portfolio.jpg',
      alt: 'portfolio fernando barajas',
      width: 1892,
      height: 801
    },
    url: 'https://fernandobg.com',
    technologies: [
        'nuxt',
        'vuejs',
        'typescript',
        'tailwindcss',
    ],
    highlights: ['SSR + Static Generation', 'i18n bilingüe (ES/EN)', 'Dark mode', 'CI/CD GitHub Actions', 'SEO con JSON-LD'],
    patterns: ['Composables', 'Auto-imports', 'Lazy Hydration'],
    date: {
      start: '2025-01',
      isCurrent: true
    },
    meta: {
      keywords: ['nuxt', 'vue', 'portfolio', 'tailwindcss', 'ssr', 'github-pages']
    }
  },

] as const
