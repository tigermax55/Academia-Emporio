// Mock data for Academia Emporio

export const CATEGORIES = [
  { id: 'ecommerce', name: 'Ecommerce', icon: 'ShoppingCart', count: 12 },
  { id: 'trading', name: 'Trading', icon: 'TrendingUp', count: 8 },
  { id: 'crypto', name: 'Crypto', icon: 'Bitcoin', count: 6 },
  { id: 'ia', name: 'Inteligencia Artificial', icon: 'Brain', count: 10 },
  { id: 'marketing', name: 'Marketing & Ads', icon: 'Megaphone', count: 9 },
  { id: 'marca-personal', name: 'Marca Personal', icon: 'User', count: 7 },
  { id: 'desarrollo-personal', name: 'Desarrollo Personal', icon: 'Target', count: 8 },
  { id: 'programacion', name: 'Programación', icon: 'Code', count: 11 },
  { id: 'redes-sociales', name: 'Redes Sociales', icon: 'Share2', count: 6 },
  { id: 'seo', name: 'SEO', icon: 'Search', count: 5 },
  { id: 'youtube', name: 'YouTube', icon: 'Youtube', count: 4 },
  { id: 'edicion-video', name: 'Edición de Video', icon: 'Video', count: 5 },
  { id: 'finanzas', name: 'Finanzas', icon: 'DollarSign', count: 6 },
  { id: 'automatizacion', name: 'Automatización', icon: 'Zap', count: 4 },
  { id: 'afiliados', name: 'Afiliados', icon: 'Link', count: 3 },
  { id: 'agencias', name: 'Agencias', icon: 'Building', count: 4 },
  { id: 'nutricion', name: 'Nutrición & Fitness', icon: 'Dumbbell', count: 3 },
  { id: 'wordpress', name: 'WordPress', icon: 'Globe', count: 4 },
  { id: 'seduccion', name: 'Seducción', icon: 'Heart', count: 2 },
  { id: 'libros', name: 'Libros', icon: 'BookOpen', count: 5 },
  { id: 'contenido', name: 'Creación de Contenido', icon: 'PenTool', count: 6 },
  { id: 'reventa', name: 'Reventa', icon: 'RefreshCw', count: 3 },
  { id: 'proveedores', name: 'Proveedores', icon: 'Truck', count: 3 }
];

export const COURSES = [
  {
    id: 1,
    title: 'Wealthy Traders – El Sensei',
    instructor: 'El Sensei',
    category: 'trading',
    image: 'https://images.unsplash.com/photo-1639825988283-39e5408b75e8?w=400&h=225&fit=crop',
    value: 997,
    rating: 4.9,
    students: 3420,
    duration: '48h',
    featured: true
  },
  {
    id: 2,
    title: 'Agencia Navigator',
    instructor: 'Iman Gadzhi',
    category: 'agencias',
    image: 'https://images.unsplash.com/photo-1579225663317-c0251b4369bc?w=400&h=225&fit=crop',
    value: 1497,
    rating: 4.8,
    students: 5200,
    duration: '62h',
    featured: true
  },
  {
    id: 3,
    title: 'Google Ads Ecommerce 2025',
    instructor: 'Ads Master',
    category: 'marketing',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=400&h=225&fit=crop',
    value: 497,
    rating: 4.7,
    students: 2100,
    duration: '24h',
    featured: false
  },
  {
    id: 4,
    title: 'Academia Amazon FBA',
    instructor: 'Paco González',
    category: 'ecommerce',
    image: 'https://images.unsplash.com/photo-1574333751907-d1df49fde1c3?w=400&h=225&fit=crop',
    value: 1997,
    rating: 4.9,
    students: 4800,
    duration: '85h',
    featured: true
  },
  {
    id: 5,
    title: 'The Real World',
    instructor: 'Andrew Tate',
    category: 'desarrollo-personal',
    image: 'https://images.unsplash.com/photo-1559163330-c30bac8c5031?w=400&h=225&fit=crop',
    value: 497,
    rating: 4.6,
    students: 12500,
    duration: '120h',
    featured: true
  },
  {
    id: 6,
    title: 'Nichos con IA',
    instructor: 'Dani Llamazares',
    category: 'ia',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=225&fit=crop',
    value: 297,
    rating: 4.8,
    students: 1800,
    duration: '18h',
    featured: false
  },
  {
    id: 7,
    title: 'Prompts ChatGPT – 750 Prompts',
    instructor: 'AI Expert',
    category: 'ia',
    image: 'https://images.unsplash.com/photo-1544847558-3ccacb31ee7f?w=400&h=225&fit=crop',
    value: 97,
    rating: 4.5,
    students: 8900,
    duration: '12h',
    featured: false
  },
  {
    id: 8,
    title: 'Escuela Tu 1Millón',
    instructor: 'Amadeo Lladós',
    category: 'marca-personal',
    image: 'https://images.unsplash.com/photo-1632910110458-435eb54b8d9a?w=400&h=225&fit=crop',
    value: 997,
    rating: 4.9,
    students: 6700,
    duration: '55h',
    featured: true
  },
  {
    id: 9,
    title: 'Creación de VSL',
    instructor: 'Germán Álvarez',
    category: 'marketing',
    image: 'https://images.unsplash.com/photo-1638838563934-a6b240189498?w=400&h=225&fit=crop',
    value: 497,
    rating: 4.7,
    students: 2300,
    duration: '22h',
    featured: false
  },
  {
    id: 10,
    title: '100 Lecciones de Negocios',
    instructor: 'Andrew Tate',
    category: 'finanzas',
    image: 'https://images.unsplash.com/photo-1639305239869-8ef28a21b313?w=400&h=225&fit=crop',
    value: 297,
    rating: 4.8,
    students: 9200,
    duration: '30h',
    featured: false
  },
  {
    id: 11,
    title: 'Marca Personal 360',
    instructor: 'Dollar Dorado',
    category: 'marca-personal',
    image: 'https://images.pexels.com/photos/3230147/pexels-photo-3230147.jpeg?w=400&h=225&fit=crop',
    value: 697,
    rating: 4.8,
    students: 3100,
    duration: '35h',
    featured: false
  },
  {
    id: 12,
    title: 'Automatizatube',
    instructor: 'Carlotta Sabina',
    category: 'youtube',
    image: 'https://images.pexels.com/photos/193777/pexels-photo-193777.jpeg?w=400&h=225&fit=crop',
    value: 397,
    rating: 4.6,
    students: 1900,
    duration: '28h',
    featured: false
  },
  {
    id: 13,
    title: 'Neuroventas',
    instructor: 'Jürgen Klaric',
    category: 'marketing',
    image: 'https://images.unsplash.com/photo-1639825988283-39e5408b75e8?w=400&h=225&fit=crop',
    value: 797,
    rating: 4.9,
    students: 7800,
    duration: '42h',
    featured: true
  },
  {
    id: 14,
    title: 'Adobe Premiere 2.0',
    instructor: 'Koncep_to',
    category: 'edicion-video',
    image: 'https://images.unsplash.com/photo-1574333751907-d1df49fde1c3?w=400&h=225&fit=crop',
    value: 297,
    rating: 4.7,
    students: 4200,
    duration: '38h',
    featured: false
  },
  {
    id: 15,
    title: 'TikTok Ads Mastery',
    instructor: 'Juan Lomana',
    category: 'marketing',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=400&h=225&fit=crop',
    value: 597,
    rating: 4.8,
    students: 2800,
    duration: '26h',
    featured: false
  },
  {
    id: 16,
    title: 'Big SEO Academy',
    instructor: 'Romuald Fons',
    category: 'seo',
    image: 'https://images.unsplash.com/photo-1559163330-c30bac8c5031?w=400&h=225&fit=crop',
    value: 997,
    rating: 4.9,
    students: 5600,
    duration: '65h',
    featured: true
  },
  {
    id: 17,
    title: 'Tradeando Day Academy',
    instructor: 'Enrique Moris',
    category: 'trading',
    image: 'https://images.unsplash.com/photo-1639305239869-8ef28a21b313?w=400&h=225&fit=crop',
    value: 1297,
    rating: 4.8,
    students: 3900,
    duration: '72h',
    featured: false
  },
  {
    id: 18,
    title: 'Dropshipping Masterclass',
    instructor: 'Ecom Pro',
    category: 'ecommerce',
    image: 'https://images.unsplash.com/photo-1579225663317-c0251b4369bc?w=400&h=225&fit=crop',
    value: 697,
    rating: 4.6,
    students: 4100,
    duration: '45h',
    featured: false
  },
  {
    id: 19,
    title: 'Crypto Trading Pro',
    instructor: 'Crypto Master',
    category: 'crypto',
    image: 'https://images.unsplash.com/photo-1638838563934-a6b240189498?w=400&h=225&fit=crop',
    value: 897,
    rating: 4.7,
    students: 2700,
    duration: '52h',
    featured: false
  },
  {
    id: 20,
    title: 'Python para Automatización',
    instructor: 'Dev Expert',
    category: 'programacion',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=225&fit=crop',
    value: 397,
    rating: 4.8,
    students: 5300,
    duration: '40h',
    featured: false
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Carlos Martínez',
    role: 'Emprendedor Digital',
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    text: 'Pagué miles de euros en cursos individuales. Con Academia Emporio tengo acceso a TODO por menos de lo que pagaba por uno solo. Increíble.',
    rating: 5
  },
  {
    id: 2,
    name: 'María López',
    role: 'Freelancer',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    text: 'En 3 meses aprendí SEO, Ads y automatización. Mi facturación se triplicó. La mejor inversión de mi vida.',
    rating: 5
  },
  {
    id: 3,
    name: 'Alejandro Ruiz',
    role: 'Trader',
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    text: 'Los cursos de trading son de primer nivel. El Sensei y Tradeando me cambiaron la perspectiva completamente.',
    rating: 5
  },
  {
    id: 4,
    name: 'Laura García',
    role: 'Content Creator',
    avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
    text: 'Pasé de 1K a 100K seguidores aplicando lo aprendido en los cursos de marca personal. 100% recomendado.',
    rating: 5
  }
];

export const UPCOMING_COURSES = [
  { title: 'Shopify Dropshipping 2025', instructor: 'Ecom King', date: 'Septiembre 2025' },
  { title: 'Facebook Ads Avanzado', instructor: 'Meta Expert', date: 'Septiembre 2025' },
  { title: 'NFT & Web3 Business', instructor: 'Crypto Guru', date: 'Octubre 2025' },
  { title: 'Copywriting Persuasivo', instructor: 'Copy Pro', date: 'Octubre 2025' }
];

export const PRICING_PLANS = [
  {
    id: 'category',
    name: 'Plan Categoría',
    price: 18,
    originalPrice: 54,
    description: 'Acceso a una categoría completa',
    features: [
      'Todos los cursos de 1 categoría',
      'Actualizaciones incluidas',
      'Acceso de por vida al precio',
      'Soporte por WhatsApp',
      'Certificados de finalización'
    ],
    popular: false,
    cta: 'Elegir Categoría'
  },
  {
    id: 'complete',
    name: 'Plan Completo',
    price: 27,
    originalPrice: 81,
    description: 'Acceso TOTAL a toda la academia',
    features: [
      '+100 cursos premium incluidos',
      'Todas las categorías desbloqueadas',
      'Nuevos cursos cada mes GRATIS',
      'Acceso de por vida al precio',
      'Soporte prioritario 24/7',
      'Certificados de finalización',
      'Comunidad privada exclusiva',
      'Bonus: Sesiones grupales mensuales'
    ],
    popular: true,
    cta: 'Quiero Acceso Total'
  }
];

export const FAQ_DATA = [
  {
    question: '¿Cómo funciona la suscripción?',
    answer: 'Una vez que te suscribes, tienes acceso inmediato a todos los cursos incluidos en tu plan. Tu suscripción se renueva automáticamente cada mes, pero puedes cancelar cuando quieras sin penalizaciones.'
  },
  {
    question: '¿El precio subirá después?',
    answer: 'Sí, el precio actual es una oferta de lanzamiento. El precio regular será de 81€/mes. Si te suscribes ahora, mantendrás el precio de 27€/mes DE POR VIDA, aunque el precio suba.'
  },
  {
    question: '¿Puedo descargar los cursos?',
    answer: 'Los cursos están disponibles en streaming para proteger el contenido de los instructores. Puedes verlos las veces que quieras desde cualquier dispositivo mientras mantengas tu suscripción activa.'
  },
  {
    question: '¿Hay garantía de devolución?',
    answer: 'Ofrecemos 7 días de garantía. Si no estás satisfecho con el contenido, te devolvemos el 100% de tu dinero sin preguntas.'
  },
  {
    question: '¿Cada cuánto añaden cursos nuevos?',
    answer: 'Añadimos entre 5 y 10 cursos nuevos cada mes. Como miembro, tendrás acceso automático a todo el contenido nuevo sin costo adicional.'
  },
  {
    question: '¿Puedo compartir mi cuenta?',
    answer: 'No, cada cuenta es personal e intransferible. Si detectamos uso compartido, la cuenta puede ser suspendida. Cada miembro debe tener su propia suscripción.'
  }
];

export const STATS = {
  totalCourses: 100,
  totalValue: 26456,
  totalStudents: 15000,
  totalHours: 1200
};
