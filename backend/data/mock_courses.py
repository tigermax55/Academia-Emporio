# Mock courses data for Academia Emporio

CATEGORIES = [
    {"id": "ecommerce", "name": "Ecommerce", "icon": "ShoppingCart", "course_count": 12},
    {"id": "trading", "name": "Trading", "icon": "TrendingUp", "course_count": 8},
    {"id": "crypto", "name": "Crypto", "icon": "Bitcoin", "course_count": 6},
    {"id": "ia", "name": "Inteligencia Artificial", "icon": "Brain", "course_count": 10},
    {"id": "marketing", "name": "Marketing & Ads", "icon": "Megaphone", "course_count": 9},
    {"id": "marca-personal", "name": "Marca Personal", "icon": "User", "course_count": 7},
    {"id": "desarrollo-personal", "name": "Desarrollo Personal", "icon": "Target", "course_count": 8},
    {"id": "programacion", "name": "Programación", "icon": "Code", "course_count": 11},
    {"id": "redes-sociales", "name": "Redes Sociales", "icon": "Share2", "course_count": 6},
    {"id": "seo", "name": "SEO", "icon": "Search", "course_count": 5},
    {"id": "youtube", "name": "YouTube", "icon": "Youtube", "course_count": 4},
    {"id": "edicion-video", "name": "Edición de Video", "icon": "Video", "course_count": 5},
    {"id": "finanzas", "name": "Finanzas", "icon": "DollarSign", "course_count": 6},
    {"id": "automatizacion", "name": "Automatización", "icon": "Zap", "course_count": 4},
    {"id": "afiliados", "name": "Afiliados", "icon": "Link", "course_count": 3},
    {"id": "agencias", "name": "Agencias", "icon": "Building", "course_count": 4},
    {"id": "nutricion", "name": "Nutrición & Fitness", "icon": "Dumbbell", "course_count": 3},
    {"id": "wordpress", "name": "WordPress", "icon": "Globe", "course_count": 4},
    {"id": "seduccion", "name": "Seducción", "icon": "Heart", "course_count": 2},
    {"id": "libros", "name": "Libros", "icon": "BookOpen", "course_count": 5},
    {"id": "contenido", "name": "Creación de Contenido", "icon": "PenTool", "course_count": 6},
    {"id": "reventa", "name": "Reventa", "icon": "RefreshCw", "course_count": 3},
    {"id": "proveedores", "name": "Proveedores", "icon": "Truck", "course_count": 3}
]

COURSES = [
    {
        "id": "wealthy-traders",
        "title": "Wealthy Traders – El Sensei",
        "instructor": "El Sensei",
        "category": "trading",
        "description": "Curso completo de trading con estrategias avanzadas para operar en los mercados financieros.",
        "image": "https://images.unsplash.com/photo-1639825988283-39e5408b75e8?w=400&h=225&fit=crop",
        "value": 997,
        "rating": 4.9,
        "students": 3420,
        "duration": "48h",
        "featured": True,
        "minio_path": "courses/wealthy-traders/"
    },
    {
        "id": "agencia-navigator",
        "title": "Agencia Navigator",
        "instructor": "Iman Gadzhi",
        "category": "agencias",
        "description": "Aprende a crear y escalar tu agencia de marketing digital desde cero.",
        "image": "https://images.unsplash.com/photo-1579225663317-c0251b4369bc?w=400&h=225&fit=crop",
        "value": 1497,
        "rating": 4.8,
        "students": 5200,
        "duration": "62h",
        "featured": True,
        "minio_path": "courses/agencia-navigator/"
    },
    {
        "id": "google-ads-ecommerce",
        "title": "Google Ads Ecommerce 2025",
        "instructor": "Ads Master",
        "category": "marketing",
        "description": "Domina Google Ads para ecommerce con las estrategias más actualizadas.",
        "image": "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=400&h=225&fit=crop",
        "value": 497,
        "rating": 4.7,
        "students": 2100,
        "duration": "24h",
        "featured": False,
        "minio_path": "courses/google-ads-ecommerce/"
    },
    {
        "id": "amazon-fba",
        "title": "Academia Amazon FBA",
        "instructor": "Paco González",
        "category": "ecommerce",
        "description": "Crea tu negocio en Amazon FBA y genera ingresos pasivos vendiendo productos.",
        "image": "https://images.unsplash.com/photo-1574333751907-d1df49fde1c3?w=400&h=225&fit=crop",
        "value": 1997,
        "rating": 4.9,
        "students": 4800,
        "duration": "85h",
        "featured": True,
        "minio_path": "courses/amazon-fba/"
    },
    {
        "id": "the-real-world",
        "title": "The Real World",
        "instructor": "Andrew Tate",
        "category": "desarrollo-personal",
        "description": "Programa de desarrollo personal y mentalidad de éxito.",
        "image": "https://images.unsplash.com/photo-1559163330-c30bac8c5031?w=400&h=225&fit=crop",
        "value": 497,
        "rating": 4.6,
        "students": 12500,
        "duration": "120h",
        "featured": True,
        "minio_path": "courses/the-real-world/"
    },
    {
        "id": "nichos-ia",
        "title": "Nichos con IA",
        "instructor": "Dani Llamazares",
        "category": "ia",
        "description": "Aprende a crear nichos rentables utilizando inteligencia artificial.",
        "image": "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=225&fit=crop",
        "value": 297,
        "rating": 4.8,
        "students": 1800,
        "duration": "18h",
        "featured": False,
        "minio_path": "courses/nichos-ia/"
    },
    {
        "id": "prompts-chatgpt",
        "title": "Prompts ChatGPT – 750 Prompts",
        "instructor": "AI Expert",
        "category": "ia",
        "description": "Colección de 750 prompts profesionales para maximizar ChatGPT.",
        "image": "https://images.unsplash.com/photo-1544847558-3ccacb31ee7f?w=400&h=225&fit=crop",
        "value": 97,
        "rating": 4.5,
        "students": 8900,
        "duration": "12h",
        "featured": False,
        "minio_path": "courses/prompts-chatgpt/"
    },
    {
        "id": "escuela-1millon",
        "title": "Escuela Tu 1Millón",
        "instructor": "Amadeo Lladós",
        "category": "marca-personal",
        "description": "Construye tu marca personal y alcanza tu primer millón.",
        "image": "https://images.unsplash.com/photo-1632910110458-435eb54b8d9a?w=400&h=225&fit=crop",
        "value": 997,
        "rating": 4.9,
        "students": 6700,
        "duration": "55h",
        "featured": True,
        "minio_path": "courses/escuela-1millon/"
    },
    {
        "id": "creacion-vsl",
        "title": "Creación de VSL",
        "instructor": "Germán Álvarez",
        "category": "marketing",
        "description": "Aprende a crear Video Sales Letters que convierten.",
        "image": "https://images.unsplash.com/photo-1638838563934-a6b240189498?w=400&h=225&fit=crop",
        "value": 497,
        "rating": 4.7,
        "students": 2300,
        "duration": "22h",
        "featured": False,
        "minio_path": "courses/creacion-vsl/"
    },
    {
        "id": "100-lecciones-negocios",
        "title": "100 Lecciones de Negocios",
        "instructor": "Andrew Tate",
        "category": "finanzas",
        "description": "100 lecciones esenciales para dominar el mundo de los negocios.",
        "image": "https://images.unsplash.com/photo-1639305239869-8ef28a21b313?w=400&h=225&fit=crop",
        "value": 297,
        "rating": 4.8,
        "students": 9200,
        "duration": "30h",
        "featured": False,
        "minio_path": "courses/100-lecciones-negocios/"
    },
    {
        "id": "marca-personal-360",
        "title": "Marca Personal 360",
        "instructor": "Dollar Dorado",
        "category": "marca-personal",
        "description": "Estrategia completa para construir y monetizar tu marca personal.",
        "image": "https://images.pexels.com/photos/3230147/pexels-photo-3230147.jpeg?w=400&h=225&fit=crop",
        "value": 697,
        "rating": 4.8,
        "students": 3100,
        "duration": "35h",
        "featured": False,
        "minio_path": "courses/marca-personal-360/"
    },
    {
        "id": "automatizatube",
        "title": "Automatizatube",
        "instructor": "Carlotta Sabina",
        "category": "youtube",
        "description": "Automatiza tu canal de YouTube y genera ingresos pasivos.",
        "image": "https://images.pexels.com/photos/193777/pexels-photo-193777.jpeg?w=400&h=225&fit=crop",
        "value": 397,
        "rating": 4.6,
        "students": 1900,
        "duration": "28h",
        "featured": False,
        "minio_path": "courses/automatizatube/"
    },
    {
        "id": "neuroventas",
        "title": "Neuroventas",
        "instructor": "Jürgen Klaric",
        "category": "marketing",
        "description": "Aprende las técnicas de neuroventas para vender más y mejor.",
        "image": "https://images.unsplash.com/photo-1639825988283-39e5408b75e8?w=400&h=225&fit=crop",
        "value": 797,
        "rating": 4.9,
        "students": 7800,
        "duration": "42h",
        "featured": True,
        "minio_path": "courses/neuroventas/"
    },
    {
        "id": "adobe-premiere",
        "title": "Adobe Premiere 2.0",
        "instructor": "Koncep_to",
        "category": "edicion-video",
        "description": "Domina Adobe Premiere Pro desde cero hasta nivel profesional.",
        "image": "https://images.unsplash.com/photo-1574333751907-d1df49fde1c3?w=400&h=225&fit=crop",
        "value": 297,
        "rating": 4.7,
        "students": 4200,
        "duration": "38h",
        "featured": False,
        "minio_path": "courses/adobe-premiere/"
    },
    {
        "id": "tiktok-ads",
        "title": "TikTok Ads Mastery",
        "instructor": "Juan Lomana",
        "category": "marketing",
        "description": "Aprende a crear campañas rentables en TikTok Ads.",
        "image": "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=400&h=225&fit=crop",
        "value": 597,
        "rating": 4.8,
        "students": 2800,
        "duration": "26h",
        "featured": False,
        "minio_path": "courses/tiktok-ads/"
    },
    {
        "id": "big-seo-academy",
        "title": "Big SEO Academy",
        "instructor": "Romuald Fons",
        "category": "seo",
        "description": "El curso más completo de SEO en español.",
        "image": "https://images.unsplash.com/photo-1559163330-c30bac8c5031?w=400&h=225&fit=crop",
        "value": 997,
        "rating": 4.9,
        "students": 5600,
        "duration": "65h",
        "featured": True,
        "minio_path": "courses/big-seo-academy/"
    },
    {
        "id": "tradeando-day",
        "title": "Tradeando Day Academy",
        "instructor": "Enrique Moris",
        "category": "trading",
        "description": "Academia de day trading con estrategias probadas.",
        "image": "https://images.unsplash.com/photo-1639305239869-8ef28a21b313?w=400&h=225&fit=crop",
        "value": 1297,
        "rating": 4.8,
        "students": 3900,
        "duration": "72h",
        "featured": False,
        "minio_path": "courses/tradeando-day/"
    },
    {
        "id": "dropshipping-masterclass",
        "title": "Dropshipping Masterclass",
        "instructor": "Ecom Pro",
        "category": "ecommerce",
        "description": "Crea tu negocio de dropshipping desde cero.",
        "image": "https://images.unsplash.com/photo-1579225663317-c0251b4369bc?w=400&h=225&fit=crop",
        "value": 697,
        "rating": 4.6,
        "students": 4100,
        "duration": "45h",
        "featured": False,
        "minio_path": "courses/dropshipping-masterclass/"
    },
    {
        "id": "crypto-trading-pro",
        "title": "Crypto Trading Pro",
        "instructor": "Crypto Master",
        "category": "crypto",
        "description": "Trading de criptomonedas con análisis técnico avanzado.",
        "image": "https://images.unsplash.com/photo-1638838563934-a6b240189498?w=400&h=225&fit=crop",
        "value": 897,
        "rating": 4.7,
        "students": 2700,
        "duration": "52h",
        "featured": False,
        "minio_path": "courses/crypto-trading-pro/"
    },
    {
        "id": "python-automatizacion",
        "title": "Python para Automatización",
        "instructor": "Dev Expert",
        "category": "programacion",
        "description": "Automatiza tareas repetitivas con Python.",
        "image": "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=225&fit=crop",
        "value": 397,
        "rating": 4.8,
        "students": 5300,
        "duration": "40h",
        "featured": False,
        "minio_path": "courses/python-automatizacion/"
    }
]

# Subscription plans
SUBSCRIPTION_PLANS = [
    {
        "id": "category",
        "name": "Plan Categoría",
        "price": 18.00,
        "original_price": 54.00,
        "currency": "eur",
        "description": "Acceso a una categoría completa",
        "features": [
            "Todos los cursos de 1 categoría",
            "Actualizaciones incluidas",
            "Acceso de por vida al precio",
            "Soporte por WhatsApp",
            "Certificados de finalización"
        ],
        "popular": False
    },
    {
        "id": "complete",
        "name": "Plan Completo",
        "price": 27.00,
        "original_price": 81.00,
        "currency": "eur",
        "description": "Acceso TOTAL a toda la academia",
        "features": [
            "+100 cursos premium incluidos",
            "Todas las categorías desbloqueadas",
            "Nuevos cursos cada mes GRATIS",
            "Acceso de por vida al precio",
            "Soporte prioritario 24/7",
            "Certificados de finalización",
            "Comunidad privada exclusiva",
            "Bonus: Sesiones grupales mensuales"
        ],
        "popular": True
    }
]


def get_course_by_id(course_id: str):
    for course in COURSES:
        if course["id"] == course_id:
            return course
    return None


def get_courses_by_category(category_id: str):
    return [c for c in COURSES if c["category"] == category_id]


def get_category_by_id(category_id: str):
    for cat in CATEGORIES:
        if cat["id"] == category_id:
            return cat
    return None
