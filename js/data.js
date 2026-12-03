/* =========================================================
   Datos de la presentación · Península Lifestyle Properties
   Precios consultados en peninsula.mx (dic 2026). Sujetos a cambio.
   ========================================================= */
window.PLP = {
  company: {
    stats: [
      { value: 20, prefix: '+', label: 'Años de trayectoria' },
      { value: 60, prefix: '+', label: 'Torres construidas' },
      { value: 40, prefix: '+', label: 'Desarrollos terminados' },
    ],
  },

  developments: [
    { id: 'brelia', name: 'Brelia Residences', city: 'Guadalajara, Jal.', img: 'assets/brelia/r-hero.webp', active: true, tag: 'Ciudad' },
    { id: 'vianto', name: 'Vianto Residences', city: 'Guadalajara, Jal.', img: 'assets/dev/vianto.webp', tag: 'Ciudad' },
    { id: 'hidalgo', name: 'Hidalgo Residences', city: 'Guadalajara, Jal.', img: 'assets/dev/hidalgo.webp', tag: 'Ciudad' },
    { id: 'cima', name: 'Cima Park', city: 'Zapopan, Jal.', img: 'assets/dev/cima.webp', tag: 'Ciudad' },
    { id: 'limu', name: 'Limu Residences', city: 'Puerto Vallarta, Jal.', img: 'assets/dev/limu.webp', tag: 'Playa' },
    { id: 'amancay', name: 'Amancay', city: 'Nuevo Vallarta, Nay.', img: 'assets/dev/amancay.webp', tag: 'Playa premium' },
    { id: 'azur', name: 'Azur Beach Residences', city: 'Acapulco, Gro.', img: 'assets/dev/azur.webp', tag: 'Playa' },
    { id: 'ditella', name: 'Ditella by La Isla', city: 'Acapulco, Gro.', img: 'assets/dev/ditella.webp', tag: 'Playa' },
    { id: 'maroa', name: 'Maroa Diamante', city: 'Acapulco, Gro.', img: 'assets/dev/maroa.webp', tag: 'Playa' },
    { id: 'via', name: 'Vía Residences', city: 'Interlomas, CDMX', img: 'assets/dev/via.webp', tag: 'Ciudad' },
    { id: 'vander', name: 'Vander Santa Fe Tower', city: 'Santa Fe, CDMX', img: 'assets/dev/vander.webp', tag: 'Ciudad' },
    { id: 'mazatlan', name: 'Península Mazatlán', city: 'Mazatlán, Sin.', img: 'assets/dev/mazatlan.webp', tag: 'Playa' },
    { id: 'marea', name: 'Marea', city: 'Cancún, Q. Roo', img: 'assets/dev/marea.webp', tag: 'Playa' },
  ],

  brelia: {
    address: 'Av. López Mateos Sur 563, Jardines del Bosque, 44520 Guadalajara, Jal.',
    mapsUrl: 'https://maps.google.com/?q=Av.+L%C3%B3pez+Mateos+Sur+563,+Jardines+del+Bosque,+Guadalajara',
    nearby: [
      { name: 'Glorieta La Minerva', img: 'assets/brelia/cerca/minerva.webp' },
      { name: 'Glorieta de la Estampida', img: 'assets/brelia/cerca/estampida.webp' },
      { name: 'Puente Matute Remus', img: 'assets/brelia/cerca/matute.webp' },
      { name: 'Hoteles Gran Turismo', img: 'assets/brelia/cerca/hoteles.webp' },
      { name: 'Restaurantes', img: 'assets/brelia/cerca/restaurantes.webp' },
      { name: 'Cafeterías', img: 'assets/brelia/cerca/cafes.webp' },
    ],

    /* Amenidades agrupadas por experiencia.
       real:true = fotografía real del desarrollo · real:false = imagen conceptual */
    amenityGroups: [
      {
        id: 'bienestar', title: 'Bienestar', kicker: 'Wellness',
        desc: 'Alberca exterior con jacuzzis, spa con vapor y cabina de hielo, y gimnasio equipado con vista a la ciudad.',
        items: [
          { name: 'Alberca exterior y jacuzzis', img: 'assets/brelia/amen-alberca.webp', real: true },
          { name: 'Alberca · vista aérea', img: 'assets/brelia/obra-2026-09c.webp', real: true },
          { name: 'Gimnasio', img: 'assets/brelia/amen-gimnasio.webp', real: true },
          { name: 'Spa · Vapor · Cabina de hielo', img: 'assets/brelia/amen-spa.webp', real: true },
          { name: 'Spa', img: 'assets/brelia/c-spa.webp', real: false },
          { name: 'Jacuzzi', img: 'assets/brelia/c-jacuzzi.webp', real: false },
        ],
      },
      {
        id: 'social', title: 'Social', kicker: 'Lifestyle',
        desc: 'Lounge, bar, sala de cine y sala de juegos: espacios para convivir sin salir de casa.',
        items: [
          { name: 'Lounge', img: 'assets/brelia/amen-lounge.webp', real: true },
          { name: 'Bar', img: 'assets/brelia/c-bar.webp', real: false },
          { name: 'Sala de cine', img: 'assets/brelia/c-cine.webp', real: false },
          { name: 'Sala de juegos', img: 'assets/brelia/c-sala-juegos.webp', real: false },
        ],
      },
      {
        id: 'familia', title: 'Familia', kicker: 'Kids & Pets',
        desc: 'Kids club, ludoteca, área de juegos infantiles, pet zone y amplias áreas verdes.',
        items: [
          { name: 'Área de juegos niños', img: 'assets/brelia/c-juegos-ninos.webp', real: false },
          { name: 'Ludoteca · Kids club', img: 'assets/brelia/c-ludoteca.webp', real: false },
          { name: 'Pet zone', img: 'assets/brelia/c-pet.webp', real: false },
          { name: 'Áreas verdes', img: 'assets/brelia/r-plaza.webp', real: false },
        ],
      },
      {
        id: 'negocios', title: 'Negocios', kicker: 'Work & Retail',
        desc: 'Business center, cafetería, área comercial en planta baja y cancha de pádel.',
        items: [
          { name: 'Business center', img: 'assets/brelia/c-business.webp', real: false },
          { name: 'Cafetería', img: 'assets/brelia/c-cafeteria.webp', real: false },
          { name: 'Área comercial', img: 'assets/brelia/c-comercial.webp', real: false },
          { name: 'Acceso y área comercial', img: 'assets/brelia/r-lobby-ext.webp', real: false },
        ],
      },
      {
        id: 'seguridad', title: 'Lobby & Seguridad', kicker: 'Arrival',
        desc: 'Lobby de doble altura y seguridad con cámaras de vigilancia las 24 horas.',
        items: [
          { name: 'Lobby', img: 'assets/brelia/amen-lobby.webp', real: true },
          { name: 'Acceso principal', img: 'assets/brelia/r-acceso.webp', real: false },
          { name: 'Seguridad 24 h', img: 'assets/brelia/c-seguridad.webp', real: false },
        ],
      },
    ],
    amenityList: [
      'Alberca exterior y jacuzzis', 'Spa / Vapor / Cabina de hielo', 'Gimnasio', 'Cancha de pádel',
      'Lobby', 'Bar', 'Sala de cine', 'Sala de juegos', 'Business center', 'Cafetería',
      'Área comercial', 'Kids club', 'Ludoteca', 'Área de juegos niños', 'Pet zone',
      'Áreas verdes', 'Seguridad y cámaras 24 h',
    ],

    timeline: [
      { date: 'Jun 2023', title: 'Proyecto', desc: 'Concepto arquitectónico: dos torres de arquitectura simétrica y estilizada sobre 3,977 m².',
        imgs: [['assets/brelia/render-fachada.webp', 'Render conceptual'], ['assets/brelia/r-aerea.webp', 'Vista aérea conceptual'], ['assets/brelia/r-planta.webp', 'Planta de conjunto']] },
      { date: 'Mar 2024', title: 'Estructura', desc: 'Arranque de la estructura sobre Av. López Mateos.',
        imgs: [['assets/brelia/obra-2024-03.webp', 'Vista aérea · marzo 2024']] },
      { date: 'Jun 2024', title: 'Crecimiento vertical', desc: 'La torre gana altura y se integra al skyline de Jardines del Bosque.',
        imgs: [['assets/brelia/obra-2024-06.webp', 'Vista aérea · junio 2024']] },
      { date: '2025', title: 'Cancelería y fachada', desc: 'Colocación de cristal y acabados de fachada.',
        imgs: [['assets/brelia/avance/jx0OzmPZBgbsEG3H2nXd.webp', 'Registro de avance'], ['assets/brelia/avance/c07FSDbo590GO6DKTgbk.webp', 'Registro de avance'], ['assets/brelia/avance/wIgiq0bxNPhL12vQ1roR.webp', 'Registro de avance']] },
      { date: 'Ene 2026', title: 'Departamento muestra', desc: 'Interiores terminados: sala-comedor, cocina, recámara, baño y vestidor.',
        imgs: [['assets/brelia/int-sala.webp', 'Sala-comedor'], ['assets/brelia/int-cocina.webp', 'Cocina'], ['assets/brelia/int-recamara.webp', 'Recámara'], ['assets/brelia/int-bano.webp', 'Baño'], ['assets/brelia/int-vestidor.webp', 'Vestidor']] },
      { date: 'Mar 2026', title: 'Fachada terminada', desc: 'La torre luce completa desde Av. López Mateos.',
        imgs: [['assets/brelia/real-fachada.webp', 'Fachada · marzo 2026']] },
      { date: 'Sep 2026', title: 'Amenidades listas', desc: 'Alberca, lobby, lounge, gimnasio y spa terminados.',
        imgs: [['assets/brelia/obra-2026-09a.webp', 'Vista aérea · septiembre 2026'], ['assets/brelia/obra-2026-09b.webp', 'Amenidades en nivel podio'], ['assets/brelia/amen-alberca.webp', 'Alberca'], ['assets/brelia/amen-lobby.webp', 'Lobby']] },
    ],

    avance: ['mKQ6OSiGZKNi1y7Kf3Lp', 'JNLqEPdt51bjbJzOUR0g', 'pV2XXmzSBk5L9c12vk9s', 'qcVGLY0oayEEkjO33AaU', 'Zk9lr8OxrkcrhTvLUzGh', 'X5geLDR2QzkSgnAhoI5n', 'c07FSDbo590GO6DKTgbk', '5MSwwQoHP8v3cxzqGeZx', 'wIgiq0bxNPhL12vQ1roR', 'jx0OzmPZBgbsEG3H2nXd']
      .map(id => `assets/brelia/avance/${id}.webp`),

    /* Inventario disponible (peninsula.mx, dic 2026) */
    units: [
      ['1C', 9203909, 2, 2, 2, 138.95, 'MGz1iozk6amNgj9TrhxC'],
      ['1D', 8711091, 3, 2, 2, 131.51, 'JUxWXalr5CXjdEEbQnOl'],
      ['1E', 8826347, 3, 2, 2, 133.25, 'rU63j32uZnbpwdNm3Ri0'],
      ['1F', 8040090, 3, 2, 2, 121.38, 'jHZRQAuIEw5GGuzrCDRn'],
      ['1G', 6344371, 2, 2, 1, 95.78, 'YmKtsR5kKrLKlevDquL1'],
      ['2C', 9249624, 2, 2, 2, 138.95, 'PrIMyjA6kKerVa9yJfZS'],
      ['2E', 8870186, 3, 2, 2, 133.25, 'HJVqe8t3CgEo54rZ5pMI'],
      ['2F', 8080024, 3, 2, 2, 121.38, 'Nn3d1V5YsKo5HUn7FI9o'],
      ['2G', 6375883, 2, 2, 1, 95.78, 'YmKtsR5kKrLKlevDquL1'],
      ['3C', 9295338, 2, 2, 2, 138.95, '29s6lauxZ52VFH3TCKyK'],
      ['3D', 8797624, 3, 2, 2, 131.51, 'YTE9eLPjsDqEGs9xraOg'],
      ['3E', 8914025, 3, 2, 2, 133.25, '91krw1vIQ2XFsiBnSa6N'],
      ['5C', 7329923, 2, 2, 1, 108.68, 'cDeVcWTtUpxtzQBIXOR2'],
      ['5D', 7045305, 3, 2, 1, 104.46, '2rhG7uh55PxiGjmdpyTp'],
      ['5E', 7033165, 3, 2, 1, 104.28, 'oH8O2fi5oIHFCL7yvo1B'],
      ['5F', 7321155, 2, 2, 1, 108.55, 'eEXcSQ5QhbLIwSTawOQx'],
      ['6B', 6961949, 2, 2, 2, 102.89, 'cYupDhn7k1ql7BnOr9JN'],
      ['6C', 7353724, 2, 2, 1, 108.68, 'cDeVcWTtUpxtzQBIXOR2'],
      ['6F', 7344927, 2, 2, 1, 108.55, '8Ufq9QBY3dNJy6VkU830'],
      ['7B', 6995800, 2, 2, 2, 102.89, 'Mb459NtfEm1qu17JqO2R'],
      ['7E', 7090310, 3, 2, 1, 104.28, 'pSYGgBmc463kGWoXJsvh'],
      ['17E', 6762264, 2, 2, 1, 94.14, 'kIGv6io6O6CUXAWNXQGc'],
      ['19E', 6813853, 2, 2, 1, 94.14, 'kIGv6io6O6CUXAWNXQGc'],
      ['LA', 5224083, 1, 1, 1, 79.13, 'T8c9kB5NTJuq13g0GLYM'],
      ['LB', 6753084, 2, 2, 1, 102.29, 'JSpJbmCte8liirJBLqeS'],
      ['LC', 6757045, 2, 2, 1, 102.35, 'JH3dQNSPX3KGEOYXubXs'],
      ['MC', 4940862, 1, 1, 1, 74.84, '5fQdS0GbrpJcorGqn348'],
    ]
      // Sólo se muestran estas unidades (para mostrar otras, agrega su clave aquí)
      .filter(([id]) => ['1C', '1D', '1F', '1G', '2C', '3E', '5C', '5D', '6B', '7E', '17E', 'LA', 'LB', 'MC'].includes(id))
      .map(([id, price, beds, baths, parking, m2, plan], i) => ({
        id, price, beds, baths, parking, m2, plan: `assets/brelia/planos/${plan}.webp`, ppm2: Math.round(price / m2),
        // foto de ejemplo del departamento muestra (en lugar del plano)
        photo: `assets/brelia/int-${['sala', 'cocina', 'recamara', 'bano', 'vestidor'][i % 5]}.webp`,
      })),
    interiors: ['sala', 'cocina', 'recamara', 'bano', 'vestidor'].map(n => `assets/brelia/int-${n}.webp`),

    gallery: [
      ['assets/brelia/r-hero.webp', 'render'], ['assets/brelia/obra-2026-09a.webp', 'real'], ['assets/brelia/r-aerea.webp', 'render'],
      ['assets/brelia/amen-alberca.webp', 'real'], ['assets/brelia/r-vertical.webp', 'render'], ['assets/brelia/int-sala.webp', 'interior'],
      ['assets/brelia/amen-lobby.webp', 'real'], ['assets/brelia/r-lobby-ext.webp', 'render'], ['assets/brelia/real-fachada.webp', 'real'],
      ['assets/brelia/int-cocina.webp', 'interior'], ['assets/brelia/r-torres.webp', 'render'], ['assets/brelia/amen-lounge.webp', 'real'],
      ['assets/brelia/obra-2026-09b.webp', 'real'], ['assets/brelia/r-noche.webp', 'render'], ['assets/brelia/int-recamara.webp', 'interior'],
      ['assets/brelia/amen-gimnasio.webp', 'real'], ['assets/brelia/r-esquina.webp', 'render'], ['assets/brelia/int-bano.webp', 'interior'],
      ['assets/brelia/r-calle.webp', 'render'], ['assets/brelia/amen-spa.webp', 'real'], ['assets/brelia/r-frontal.webp', 'render'],
      ['assets/brelia/obra-2026-09c.webp', 'real'], ['assets/brelia/int-vestidor.webp', 'interior'], ['assets/brelia/r-plaza.webp', 'render'],
      ['assets/brelia/r-acceso.webp', 'render'], ['assets/brelia/r-planta.webp', 'render'],
    ],
  },
};
