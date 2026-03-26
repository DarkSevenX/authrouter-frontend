export type Lang = 'en' | 'es'

export const t = {
  en: {
    nav: {
      github: 'GitHub',
      npm: 'npm',
    },
    hero: {
      badge: 'v4.0.0 · TypeScript ready',
      title: 'Auth for Express,\ndone right.',
      subtitle:
        'Drop-in JWT authentication router for Express + Prisma. Register, login, and protect routes — in minutes, not hours.',
      install: 'npm install express-authrouter',
      copied: 'Copied!',
      copy: 'Copy',
      cta: 'Get started',
      github: 'View on GitHub',
    },
    features: {
      title: 'Everything you need.',
      subtitle: 'No boilerplate. No configuration. Just auth.',
      items: [
        {
          label: 'plug & play',
          desc: 'Mount in one line. POST /register and /login are instantly available.',
        },
        {
          label: 'jwt',
          desc: 'Sign and verify tokens with configurable expiry. Secrets stay private.',
        },
        {
          label: 'bcrypt',
          desc: 'Passwords are hashed automatically at saltRounds 10. Always.',
        },
        {
          label: 'typescript',
          desc: 'Full type safety out of the box. Works seamlessly in JavaScript too.',
        },
        {
          label: 'prisma orm',
          desc: 'Works with any model name. Pass userModel: "account" and done.',
        },
        {
          label: 'protect()',
          desc: 'Guard any route with one middleware. req.user is typed for you.',
        },
      ],
    },
    quickstart: {
      title: 'Up and running in seconds.',
      subtitle: 'This is all the code you need.',
    },
    api: {
      title: 'API reference.',
      items: [
        {
          method: 'auth.routes()',
          desc: 'Returns a fresh Express Router with POST /register and POST /login. Safe to mount under multiple prefixes.',
          tag: 'Router',
        },
        {
          method: 'auth.protect()',
          desc: 'Returns a middleware that reads Authorization: Bearer <token>. Sets req.user on success.',
          tag: 'Middleware',
        },
        {
          method: 'auth.result()',
          desc: 'Reads express-validator results. Returns 400 with { errors: [...] } if validation fails.',
          tag: 'Middleware',
        },
        {
          method: 'userModelExists()',
          desc: 'Named export for startup checks. Verifies that Prisma migrations have been applied.',
          tag: 'Utility',
        },
      ],
    },
    footer: {
      made: 'Built by',
      license: 'MIT License',
      tagline: 'Open source. Free forever.',
    },
  },

  es: {
    nav: {
      github: 'GitHub',
      npm: 'npm',
    },
    hero: {
      badge: 'v4.0.0 · TypeScript incluido',
      title: 'Auth para Express,\nbien hecho.',
      subtitle:
        'Router de autenticación JWT para Express + Prisma. Registro, login y rutas protegidas — en minutos, no horas.',
      install: 'npm install express-authrouter',
      copied: '¡Copiado!',
      copy: 'Copiar',
      cta: 'Comenzar',
      github: 'Ver en GitHub',
    },
    features: {
      title: 'Todo lo que necesitas.',
      subtitle: 'Sin boilerplate. Sin configuración. Solo auth.',
      items: [
        {
          label: 'plug & play',
          desc: 'Monta en una línea. POST /register y /login listos al instante.',
        },
        {
          label: 'jwt',
          desc: 'Firma y verifica tokens con expiración configurable. Los secretos permanecen privados.',
        },
        {
          label: 'bcrypt',
          desc: 'Las contraseñas se hashean automáticamente con saltRounds 10. Siempre.',
        },
        {
          label: 'typescript',
          desc: 'Tipos completos incluidos. Funciona perfectamente en JavaScript también.',
        },
        {
          label: 'prisma orm',
          desc: 'Funciona con cualquier nombre de modelo. Pasa userModel: "account" y listo.',
        },
        {
          label: 'protect()',
          desc: 'Protege cualquier ruta con un middleware. req.user ya viene tipado.',
        },
      ],
    },
    quickstart: {
      title: 'Funcionando en segundos.',
      subtitle: 'Este es todo el código que necesitas.',
    },
    api: {
      title: 'Referencia de API.',
      items: [
        {
          method: 'auth.routes()',
          desc: 'Devuelve un Router Express con POST /register y POST /login. Seguro para montar en múltiples prefijos.',
          tag: 'Router',
        },
        {
          method: 'auth.protect()',
          desc: 'Devuelve un middleware que lee Authorization: Bearer <token>. Asigna req.user en caso de éxito.',
          tag: 'Middleware',
        },
        {
          method: 'auth.result()',
          desc: 'Lee resultados de express-validator. Devuelve 400 con { errors: [...] } si la validación falla.',
          tag: 'Middleware',
        },
        {
          method: 'userModelExists()',
          desc: 'Export nombrado para verificar al arrancar que las migraciones de Prisma se han aplicado.',
          tag: 'Utilidad',
        },
      ],
    },
    footer: {
      made: 'Hecho por',
      license: 'Licencia MIT',
      tagline: 'Código abierto. Gratis para siempre.',
    },
  },
} as const
