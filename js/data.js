/* ============================================================
   data.js — Fuente de datos compartida (portafolio + admin)
   Estos son los valores por defecto. El panel guarda en el servidor
   (Netlify Blobs) y lo guardado tiene prioridad sobre esto.
============================================================ */

/* ============================================================
   DATA — Edita aquí para personalizar contenido
============================================================ */

/* PROJECTS
   Para agregar un proyecto:
   1. Copia un objeto de la lista
   2. Cambia todos los campos
   3. La categoría debe coincidir con los filtros: branding | uxui | editorial | motion
   4. col: "col-8", "col-4", "col-6", "col-12" controla el tamaño en grid
*/
// ── PROYECTOS reales de Behance ──────────────────────────────
// thumb: portada principal
// images: galería (hasta ~10). Usa URLs de Unsplash o tus propias imágenes.
// figmaUrl: (solo UX/UI) link embed de Figma. Pega aquí tu URL de prototipo.
// siteUrl: (opcional) dirección del sitio publicado; la ficha muestra «Ver sitio».
// col: "col-8" | "col-4" | "col-6" | "col-12"
const PROJECTS = [
    {
      "id": 13,
      "title": "MURA, tienda de cuadros personalizados",
      "titleEn": "MURA, custom wall art store",
      "category": "uxui",
      "categoryLabel": "UX/UI",
      "thumb": "img/mura-portada.webp",
      "images": [
        "img/mura-dispositivos.webp",
        "img/mura-inicio.webp",
        "img/mura-crear.webp",
        "img/mura-producto.webp",
        "img/mura-movil.webp"
      ],
      "description": "Ecommerce de cuadros para la pared, con catálogo y un creador para convertir una foto propia en cuadro. Se sube la imagen, se elige medida y laminado, y la tienda muestra el resultado sobre una pared a escala real con el precio al instante. Diseñado y desarrollado para escritorio y celular.",
      "descriptionEn": "An online store for wall art, with a catalogue and a builder that turns your own photo into a print. You upload the image, pick a size and finish, and see it to scale on a wall with the price right there. Designed and built for desktop and mobile.",
      "tags": [
        "Ecommerce",
        "UX/UI",
        "Desarrollo web",
        "Mobile"
      ],
      "client": "MURA",
      "year": "2026",
      "role": "Diseño UX/UI y desarrollo web",
      "caseStudy": {
        "challenge": "Comprar un cuadro en línea obliga a imaginar dos cosas: cuánto ocupa en la pared y si la foto aguanta ese tamaño impresa.",
        "challengeEn": "Buying wall art online leaves you guessing at two things: how much wall it takes up, and whether your photo holds up at that size.",
        "process": "El creador se divide en tres pasos: subir la foto, elegir medida y laminado, y encuadrarla. La vista previa pone el cuadro a escala en una sala, sugiere la medida según la forma de la imagen y avisa si la resolución no alcanza. En celular, «Crear» ocupa el centro de la barra inferior.",
        "processEn": "The builder has three steps: upload the photo, pick a size and finish, then frame it. The preview hangs it to scale in a living room, suggests a size from the shape of the image and warns you if the resolution falls short. On mobile, “Create” sits in the middle of the bottom bar.",
        "outcome": "Una tienda publicada, con catálogo filtrable por estilo, colección y medida, fichas de producto, favoritos, carrito y pago contra entrega.",
        "outcomeEn": "A live store with a catalogue you can filter by style, collection and size, product pages, favourites, a cart and cash on delivery."
      },
      "behanceUrl": "",
      "figmaUrl": "",
      "siteUrl": "https://cuadrosmura.com",
      "col": "col-8"
    },
    {
      "id": 14,
      "title": "AFRA, tienda de ropa streetwear",
      "titleEn": "AFRA, streetwear store",
      "category": "uxui",
      "categoryLabel": "UX/UI",
      "thumb": "img/afra-portada.webp",
      "images": [
        "img/afra-dispositivos.webp",
        "img/afra-catalogo.webp",
        "img/afra-producto.webp",
        "img/afra-movil.webp"
      ],
      "description": "Ecommerce de ropa urbana. El catálogo se filtra por prenda, marca y talla, y se puede ver en dos, tres o cuatro columnas. La ficha muestra las tallas disponibles y permite comprar desde el carrito o pedir por WhatsApp. Diseñado y desarrollado para escritorio y celular.",
      "descriptionEn": "An online streetwear store. The catalogue filters by garment, brand and size, and switches between two, three or four columns. Product pages show which sizes are left and let you buy through the cart or order on WhatsApp. Designed and built for desktop and mobile.",
      "tags": [
        "Ecommerce",
        "UX/UI",
        "Desarrollo web",
        "Mobile"
      ],
      "client": "AFRA (proyecto propio)",
      "year": "2026",
      "role": "Diseño UX/UI y desarrollo web",
      "behanceUrl": "",
      "figmaUrl": "",
      "siteUrl": "https://www.wearafra.com",
      "col": "col-4"
    },
    {
      "id": 15,
      "title": "Manual de Marca Frifroc",
      "titleEn": "Brand Manual — Frifroc",
      "category": "branding",
      "categoryLabel": "Branding",
      "thumb": "img/frifroc-mockup.webp",
      "images": [
        "img/frifroc-portada.webp",
        "img/frifroc-versiones.webp",
        "img/frifroc-sistema.webp",
        "img/frifroc-color.webp",
        "img/frifroc-tipografia.webp",
        "img/frifroc-recursos.webp",
        "img/frifroc-caja.webp",
        "img/frifroc-bolsas.webp",
        "img/frifroc-stickers.webp"
      ],
      "description": "Manual de identidad para una marca boyacense de venta y reparación de celulares. Define las versiones de la rana y del logotipo, tres niveles del símbolo según el tamaño, color, tipografía y un patrón sacado de las ventosas de la rana. Llega hasta empaques, bolsas de entrega y stickers de garantía.",
      "descriptionEn": "Identity manual for a phone sales and repair brand from Boyacá, Colombia. It sets out the versions of the frog and wordmark, three levels of the symbol depending on size, color, type and a pattern drawn from the frog's toe pads. It goes all the way to boxes, repair bags and warranty stickers.",
      "tags": [
        "Branding",
        "Manual de marca",
        "Illustrator",
        "Empaques"
      ],
      "client": "Frifroc",
      "year": "2026",
      "role": "Diseñador de marca",
      "behanceUrl": "",
      "figmaUrl": "",
      "col": "col-4"
    },
    {
      "id": 16,
      "title": "Manual de Marca Josefa Burgerhouse",
      "titleEn": "Brand Manual — Josefa Burgerhouse",
      "category": "branding",
      "categoryLabel": "Branding",
      "thumb": "img/josefa-mockup.webp",
      "images": [
        "img/josefa-portada.webp",
        "img/josefa-logotipo.webp",
        "img/josefa-versiones.webp",
        "img/josefa-isotipo.webp",
        "img/josefa-color.webp",
        "img/josefa-menu.webp",
        "img/josefa-empaques.webp"
      ],
      "description": "Manual de identidad de 30 páginas para una hamburguesería de Jenesano, Boyacá. Reúne el logotipo y sus versiones, la «J» como firma corta, una paleta de carbón, crema y bronce, la jerarquía tipográfica del menú, la voz de la marca y su aplicación en empaques, uniformes y fachada.",
      "descriptionEn": "A 30-page identity manual for a burger restaurant in Jenesano, Boyacá. It covers the logo and its versions, the “J” as a short signature, a charcoal, cream and bronze palette, the type hierarchy for the menu, the brand voice and how it all lands on packaging, uniforms and signage.",
      "tags": [
        "Branding",
        "Manual de marca",
        "Identidad visual",
        "Empaques"
      ],
      "client": "Josefa Burgerhouse",
      "year": "2026",
      "role": "Diseñador de marca",
      "behanceUrl": "",
      "figmaUrl": "",
      "col": "col-4"
    },
    {
      "id": 1,
      "title": "Manual de Marca Pineda Martínez Odontología",
      "titleEn": "Brand Manual — Pineda Martínez Dentistry",
      "category": "branding",
      "categoryLabel": "Branding",
      "thumb": "https://mir-s3-cdn-cf.behance.net/projects/404/e5c3be219375339.Y3JvcCw5MjAsNzIwLDE4MCww.jpg",
      "images": [
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/862e42219375339.67b11a48865e6.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e25fbf219375339.67b11a4886be9.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/a26cc6219375339.67b11a4885cee.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/bcdb7c219375339.67b11a48829d2.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/3d7359219375339.67b11a48840c7.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/7ccfa2219375339.67b11a4883545.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/b91572219375339.67b11a48809bd.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/872970219375339.67b11a488106a.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/df6255219375339.67b11a48802d2.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/0a18ce219375339.67b11a4882331.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f61b06219375339.67b11a48851dd.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/575f1b219375339.67b11a488308d.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/ad23db219375339.67b11a4884856.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/8e155e219375339.67b11a4881e29.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/ac6b3c219375339.67b11a4881749.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/58c15c219375339.67b11a4883a4a.jpg"
      ],
      "description": "Desarrollo del manual de marca completo para una clínica odontológica: logotipo, sistema de color, tipografía, iconografía, aplicaciones en redes sociales y papelería. Proyecto realizado en Adobe Illustrator y Photoshop.",
      "descriptionEn": "Complete brand manual development for a dental clinic: logo, color system, typography, iconography, social media and stationery applications. Project made in Adobe Illustrator and Photoshop.",
      "tags": [
        "Branding",
        "Logo Design",
        "Illustrator",
        "Visual Identity",
        "Social Media"
      ],
      "client": "Pineda Martínez Odontología",
      "year": "2025",
      "role": "Diseñador de marca",
      "caseStudy": {
        "challenge": "Una clínica odontológica sin sistema de marca: cada pieza —redes, papelería, señalética— se resolvía por separado, sin criterio común de logotipo, color ni tipografía. El encargo fue construir ese criterio y dejarlo documentado para que el equipo pudiera aplicarlo sin un diseñador de por medio.",
        "challengeEn": "A dental clinic with no brand system: every piece — social, stationery, signage — was solved separately, with no shared criteria for logo, colour or type. The job was to build those rules and write them down, so the team could apply them without a designer in the loop.",
        "process": "Partí del logotipo y desde ahí derivé el sistema completo: paleta, jerarquía tipográfica e iconografía. Probé cada decisión contra las aplicaciones reales —redes sociales y papelería— antes de darla por buena, y recogí el resultado en un manual con usos correctos e incorrectos. Producción en Illustrator y Photoshop.",
        "processEn": "I started from the logo and derived the whole system from it: palette, type hierarchy and iconography. I tested every decision against the real applications — social posts, stationery — before keeping it, and wrote the result into a manual showing the right and wrong ways to use it. Produced in Illustrator and Photoshop.",
        "outcome": "La clínica quedó con un manual completo y aplicaciones listas para producción: las piezas nuevas se generan a partir de reglas escritas y no del criterio de quien las haga ese día.",
        "outcomeEn": "The clinic ended up with a full manual and artwork ready for production: new pieces now come from written rules instead of from whoever happens to be making them that day.",
        "draft": true
      },
      "behanceUrl": "https://www.behance.net/gallery/219375339/Manual-de-Marca-Pineda-Martinez-Odontologia",
      "col": "col-8"
    },
    {
      "id": 17,
      "title": "Manual de Marca Jacqueline Caro",
      "titleEn": "Brand Manual — Jacqueline Caro",
      "category": "branding",
      "categoryLabel": "Branding",
      "thumb": "img/jacqueline-mockup.webp",
      "images": [
        "img/jacqueline-portada.webp",
        "img/jacqueline-construccion.webp",
        "img/jacqueline-versiones.webp",
        "img/jacqueline-eslogan.webp",
        "img/jacqueline-tipografia.webp",
        "img/jacqueline-color.webp",
        "img/jacqueline-papeleria.webp",
        "img/jacqueline-pendon.webp"
      ],
      "description": "Identidad para una campaña política en Boyacá. El nombre se apoya en el mapa del departamento y el eslogan cambia una sola palabra según el tema: Boyacá, salud, deporte. El manual, de 33 páginas, incluye construcción, usos correctos, color, tipografía, papelería y pendones.",
      "descriptionEn": "Identity for a political campaign in Boyacá, Colombia. The name sits on the map of the region, and the slogan swaps a single word depending on the topic: Boyacá, health, sport. The 33-page manual covers construction, correct use, color, type, stationery and banners.",
      "tags": [
        "Branding",
        "Manual de marca",
        "Illustrator",
        "Campaña política"
      ],
      "client": "Campaña Jacqueline Caro",
      "year": "2025",
      "role": "Diseñador de marca",
      "behanceUrl": "",
      "figmaUrl": "",
      "col": "col-4"
    },
    {
      "id": 2,
      "title": "Diseño Página Web Polaris",
      "titleEn": "Polaris Website Design",
      "category": "uxui",
      "categoryLabel": "UX/UI",
      "thumb": "https://mir-s3-cdn-cf.behance.net/projects/404/92a114192686175.Y3JvcCwxMzgwLDEwODAsMjcwLDA.jpg",
      "images": [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ca1df1192686175.65df7ac9d7931.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/fdf584192686175.65df7ac9d9cd6.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/59b7ee192686175.65df7ac9d8425.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f89f03192686175.65df7ac9d6dde.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/334493192686175.65df7ac9d6004.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/762ff8192686175.65df7ac9d91c0.jpg"
      ],
      "description": "Diseño de página web para la marca Polaris. Concepto visual, wireframes y prototipo de alta fidelidad enfocado en la experiencia del usuario, estructura de contenido y jerarquía visual de marca.",
      "descriptionEn": "Website design for the Polaris brand. Visual concept, wireframes and high-fidelity prototype focused on user experience, content structure and brand visual hierarchy.",
      "tags": [
        "Web Design",
        "UX/UI",
        "Figma",
        "Prototipado"
      ],
      "client": "Polaris",
      "year": "2024",
      "role": "UX/UI Designer",
      "behanceUrl": "https://www.behance.net/gallery/192686175/Diseno-Pagina-Web-Polaris",
      "figmaUrl": "https://www.figma.com/proto/example-polaris",
      "col": "col-4"
    },
    {
      "id": 4,
      "title": "Material de Diseño en Logyca",
      "titleEn": "Design Material at Logyca",
      "category": "branding",
      "categoryLabel": "Branding",
      "thumb": "https://mir-s3-cdn-cf.behance.net/projects/404/3bfd48192692797.Y3JvcCw4MDgsNjMyLDAsMA.jpg",
      "images": [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/215b82192692797.65df8f23d1502.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/03d881192692797.65df8f23d06b7.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2e5aa8192692797.65df8f23cf7bc.jpg"
      ],
      "description": "Lideré la creación y el despliegue de la identidad visual para canales digitales, incluyendo redes sociales, campañas de email marketing y el diseño estratégico de landing pages. Mi gestión se centró en el desarrollo de piezas gráficas de alto impacto bajo estándares corporativos rigurosos, garantizando una estética profesional en cada punto de contacto. Logré potenciar la presencia digital de la marca mediante soluciones visuales atractivas que equilibraron la funcionalidad con una comunicación visual efectiva.",
      "descriptionEn": "Led the creation and deployment of visual identity for digital channels, including social media, email marketing campaigns and strategic landing page design. Focused on developing high-impact graphic pieces under rigorous corporate standards, ensuring professional aesthetics at every touchpoint.",
      "tags": [
        "Illustrator",
        "Social Media",
        "Email Marketing",
        "Landing Pages"
      ],
      "client": "Logyca",
      "year": "2022",
      "role": "Diseñador Gráfico",
      "caseStudy": {
        "challenge": "Sostener una presencia digital coherente en varios canales a la vez —redes sociales, email marketing y landing pages— bajo estándares corporativos estrictos y con un ritmo de producción alto.",
        "challengeEn": "Keeping one coherent digital presence across several channels at once — social media, email marketing and landing pages — under strict corporate standards and at a high production rate.",
        "process": "Asumí la creación y el despliegue de la identidad visual para esos canales. Trabajé cada pieza dentro del marco corporativo y coordiné los formatos entre social, email y landing, de modo que la marca se leyera igual en todos los puntos de contacto.",
        "processEn": "I took on the creation and rollout of the visual identity for those channels, working each piece within the corporate framework and coordinating formats across social, email and landing pages so the brand read the same wherever you found it.",
        "outcome": "La marca ganó consistencia en todos sus puntos de contacto digitales, con piezas que cumplen el estándar corporativo sin quedarse en lo genérico.",
        "outcomeEn": "The brand gained consistency across every digital touchpoint, with pieces that meet the corporate standard without settling for the generic.",
        "draft": true
      },
      "behanceUrl": "https://www.behance.net/gallery/192692797/Material-de-Diseno-en-Logyca",
      "col": "col-4"
    },
    {
      "id": 5,
      "title": "Rediseño Página Web Colegio Virtual",
      "titleEn": "Virtual School Website Redesign",
      "category": "uxui",
      "categoryLabel": "UX/UI",
      "thumb": "https://mir-s3-cdn-cf.behance.net/projects/404/81f5be141231141.Y3JvcCwxMDA3LDc4OCwxOTcsMA.jpg",
      "images": [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/5513e7141231141.65df781a0cc2e.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2543f6141231141.624faeb1026ec.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/71ce1d141231141.624faeb0f3607.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/be9df9141231141.624faeb0f3dac.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/176b27141231141.624faeb103ec3.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/180531141231141.624faeb1016b4.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d73357141231141.624faeb1037b2.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/edfe3f141231141.624faeb100629.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/07a145141231141.624faeb100ea1.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/541b9a141231141.624faeb101ee8.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/f05d60141231141.624faeb102e62.jpg"
      ],
      "description": "Análisis de experiencia de usuario e implementación de rediseño completo para la plataforma web de un colegio virtual. Identificación de puntos de dolor, propuesta de nueva arquitectura de información y prototipado de alta fidelidad para mejorar la navegación y accesibilidad del sitio.",
      "descriptionEn": "User experience analysis and complete redesign implementation for a virtual school web platform. Pain point identification, new information architecture proposal and high-fidelity prototyping to improve site navigation and accessibility.",
      "tags": [
        "UX Research",
        "Web Design",
        "Rediseño",
        "Figma"
      ],
      "client": "Colegio Virtual",
      "year": "2022",
      "role": "UX/UI Designer",
      "caseStudy": {
        "challenge": "La plataforma web del colegio había ido creciendo por acumulación: los contenidos estaban donde la institución los fue colocando, no donde los buscaban las familias y los estudiantes.",
        "challengeEn": "The school web platform had grown by accumulation: content sat where the institution had placed it over time, not where families and students were looking for it.",
        "process": "Empecé con un análisis de experiencia para localizar los puntos de dolor concretos, no los supuestos. Con eso propuse una arquitectura de información nueva y la llevé a prototipo de alta fidelidad en Figma, revisando en paralelo la accesibilidad del sitio.",
        "processEn": "I started by working out where people were actually getting stuck, rather than where we assumed they were. From there I proposed a new information architecture and took it to a high-fidelity Figma prototype, reviewing site accessibility along the way.",
        "outcome": "El rediseño reordenó la navegación alrededor de las tareas reales de quien usa el sitio, y dejó un prototipo completo como base para la implementación.",
        "outcomeEn": "The redesign put navigation around what people actually come to the site to do, and left a finished prototype to build from.",
        "draft": true
      },
      "behanceUrl": "https://www.behance.net/gallery/141231141/Rediseno-Pagina-Web-Colegio-Virtual",
      "figmaUrl": "https://www.figma.com/proto/example-colegio",
      "col": "col-6"
    },
    {
      "id": 8,
      "title": "Linio — Piezas Promocionales",
      "titleEn": "Linio — Promotional Pieces",
      "category": "branding",
      "categoryLabel": "Branding",
      "thumb": "https://mir-s3-cdn-cf.behance.net/projects/404/29e670192686691.Y3JvcCw4OTEsNjk3LDk5LDA.jpg",
      "images": [
        "https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/bd4b62192686691.65df7c1e5006e.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/disp_webp/7a9c3d192686691.65df7c1e4f2a6.jpg"
      ],
      "description": "Diseño de piezas promocionales y publicitarias para Linio. Banners digitales, creatividades para redes sociales y materiales de campaña manteniendo coherencia con los estándares visuales de la marca.",
      "descriptionEn": "Design of promotional and advertising pieces for Linio. Digital banners, social media creatives and campaign materials maintaining consistency with the brand's visual standards.",
      "tags": [
        "Diseño publicitario",
        "Social Media",
        "Banners",
        "Illustrator"
      ],
      "client": "Linio",
      "year": "2024",
      "role": "Diseñador Gráfico",
      "behanceUrl": "https://www.behance.net/gallery/192686691/Linio-Piezas-Promocionales",
      "col": "col-4"
    },
    {
      "id": 11,
      "title": "Flyer Promocional Jenesano Boyacá",
      "titleEn": "Jenesano Boyacá Promotional Flyer",
      "category": "branding",
      "categoryLabel": "Branding",
      "thumb": "https://mir-s3-cdn-cf.behance.net/projects/404/bc0cd9137862597.Y3JvcCw4MDgsNjMyLDAsMA.jpg",
      "images": [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/7b4645137862597.621312bbb4818.jpg"
      ],
      "description": "Diseño de flyer promocional para el municipio de Jenesano, Boyacá. Pieza publicitaria orientada al turismo local con identidad visual que resalta la cultura y el atractivo natural de la región.",
      "descriptionEn": "Promotional flyer design for the municipality of Jenesano, Boyacá. Advertising piece oriented to local tourism with visual identity that highlights the culture and natural appeal of the region.",
      "tags": [
        "Diseño editorial",
        "Turismo",
        "Illustrator",
        "Impresión"
      ],
      "client": "Jenesano, Boyacá",
      "year": "2022",
      "role": "Diseñador Gráfico",
      "behanceUrl": "https://www.behance.net/gallery/137862597/Flyer-Promocional-Jenesano-Boyaca",
      "col": "col-4"
    },
    {
      "id": 3,
      "title": "App para Adopción de Mascotas",
      "titleEn": "Pet Adoption App",
      "category": "uxui",
      "categoryLabel": "UX/UI",
      "thumb": "https://mir-s3-cdn-cf.behance.net/projects/404/489cf7138433671.Y3JvcCw4MDksNjMyLDAsMA.jpg",
      "images": [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2c93a8138433671.621da42bbf07a.jpg"
      ],
      "description": "Diseño de aplicación móvil para adopción de mascotas. Investigación de usuarios, arquitectura de información, flujos de navegación y prototipo de alta fidelidad en Figma. Proyecto con 175 visualizaciones en Behance.",
      "descriptionEn": "Mobile app design for pet adoption. User research, information architecture, navigation flows and high-fidelity prototype in Figma. Behance project with 175 views.",
      "tags": [
        "Mobile Design",
        "Figma",
        "UX Research",
        "Prototipado"
      ],
      "client": "Proyecto personal",
      "year": "2022",
      "role": "UX/UI Designer",
      "behanceUrl": "https://www.behance.net/gallery/138433671/App-para-Adopcion-de-Mascotas",
      "figmaUrl": "https://www.figma.com/proto/example-mascotas",
      "col": "col-4"
    },
    {
      "id": 6,
      "title": "Prototipo — App Renta de Autos",
      "titleEn": "Prototype — Car Rental App",
      "category": "uxui",
      "categoryLabel": "UX/UI",
      "thumb": "https://mir-s3-cdn-cf.behance.net/projects/404/2f2016139346567.Y3JvcCw5MjAsNzIwLDE4MCww.jpg",
      "images": [
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/24e163139346567.622e456fae8d1.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f5985c139346567.622e456faef21.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/ab89c1139346567.622e456faf537.jpg"
      ],
      "description": "Prototipo de concepto para aplicación móvil de renta de autos. Flujos completos de usuario: búsqueda, selección de vehículo, reserva y pago. Diseño centrado en la simplicidad del proceso y la confianza del usuario en la transacción.",
      "descriptionEn": "Concept prototype for a car rental mobile app. Complete user flows: search, vehicle selection, booking and payment. Design centered on process simplicity and user trust in the transaction.",
      "tags": [
        "Mobile Design",
        "Figma",
        "Prototipado",
        "UX"
      ],
      "client": "Proyecto de concepto",
      "year": "2022",
      "role": "UX/UI Designer",
      "behanceUrl": "https://www.behance.net/gallery/139346567/Prototipo-concepto-de-app-para-renta-de-autos",
      "figmaUrl": "https://www.figma.com/proto/example-autos",
      "col": "col-4"
    },
    {
      "id": 7,
      "title": "Prototipo Landing Page Red 5G",
      "titleEn": "5G Network Landing Page Prototype",
      "category": "uxui",
      "categoryLabel": "UX/UI",
      "thumb": "https://mir-s3-cdn-cf.behance.net/projects/404/53a58c142442963.Y3JvcCwxMjkyLDEwMTAsMCwzNQ.jpg",
      "images": [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/4201a5142442963.62671e0619e8b.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9e93ad142442963.62671e061b23e.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/c2cb42142442963.62671e061c620.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9d76be142442963.62671e061b9ce.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/2b20aa142442963.62671e061aa82.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/385a2a142442963.62671e061c0f8.jpg"
      ],
      "description": "Prototipo de concepto para landing page de servicio de Red 5G. Diseño de interfaz moderna y tecnológica, con énfasis en la jerarquía de información, llamadas a la acción y una estética que transmite innovación y velocidad.",
      "descriptionEn": "Concept prototype for a 5G Network service landing page. Modern and technological interface design, with emphasis on information hierarchy, calls to action and an aesthetic that conveys innovation and speed.",
      "tags": [
        "Landing Page",
        "Web Design",
        "Figma",
        "UI"
      ],
      "client": "Proyecto de concepto",
      "year": "2022",
      "role": "UX/UI Designer",
      "behanceUrl": "https://www.behance.net/gallery/142442963/Prototipo-Landing-Page-Red5G-concepto",
      "figmaUrl": "https://www.figma.com/proto/example-5g",
      "col": "col-4"
    },
    {
      "id": 9,
      "title": "Campaña Redes Sociales Yanbal",
      "titleEn": "Yanbal Social Media Campaign",
      "category": "branding",
      "categoryLabel": "Branding",
      "thumb": "https://mir-s3-cdn-cf.behance.net/projects/404/35ed5b137863125.Y3JvcCwzNDY4LDI3MTMsNjAwOSww.jpg",
      "images": [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400/f512b6137863125.621316436a891.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/5d96d5137863125.621316436b07e.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/d7cdcc137863125.6213164369a22.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/ce9884137863125.621316436a228.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/ba1901137863125.621316436b7bf.jpg"
      ],
      "description": "Concepto de campaña para redes sociales de Yanbal. Desarrollo de línea gráfica, sistema de piezas para distintos formatos digitales y propuesta de storytelling visual coherente con la identidad de la marca de cosméticos y joyería.",
      "descriptionEn": "Campaign concept for Yanbal social media. Development of graphic line, pieces system for different digital formats and visual storytelling proposal consistent with the cosmetics and jewelry brand identity.",
      "tags": [
        "Social Media",
        "Campaña digital",
        "Branding",
        "Illustrator"
      ],
      "client": "Proyecto de concepto",
      "year": "2022",
      "role": "Diseñador Gráfico",
      "behanceUrl": "https://www.behance.net/gallery/137863125/Concepto-Campana-de-Redes-Sociales-Yanbal",
      "col": "col-6"
    },
    {
      "id": 10,
      "title": "Prototipo Renovación App Picap",
      "titleEn": "Picap App Renewal Prototype",
      "category": "uxui",
      "categoryLabel": "UX/UI",
      "thumb": "https://mir-s3-cdn-cf.behance.net/projects/404/748a54140713837.Y3JvcCw5NjksNzU4LDIwNCww.jpg",
      "images": [
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9115e1140713837.624639594490d.jpg"
      ],
      "description": "Concepto de renovación de la aplicación móvil de Picap, plataforma de movilidad urbana en moto. Análisis de la app actual, identificación de oportunidades de mejora en UX y propuesta de rediseño de flujos principales con prototipo de alta fidelidad.",
      "descriptionEn": "Renewal concept for Picap's mobile app, an urban motorcycle mobility platform. Analysis of the current app, UX improvement opportunity identification and high-fidelity prototype redesign proposal for main flows.",
      "tags": [
        "Mobile Design",
        "Figma",
        "UX Research",
        "Rediseño"
      ],
      "client": "Picap (concepto)",
      "year": "2022",
      "role": "UX/UI Designer",
      "behanceUrl": "https://www.behance.net/gallery/140713837/Prototipo-concepto-de-renovacion-app-picap",
      "figmaUrl": "https://www.figma.com/proto/example-picap",
      "col": "col-4"
    },
    {
      "id": 12,
      "title": "Concepto Ambientador Chocolatina JET",
      "titleEn": "Chocolatina JET Air Freshener Concept",
      "category": "branding",
      "categoryLabel": "Branding",
      "thumb": "https://mir-s3-cdn-cf.behance.net/projects/404/c8d902137862461.Y3JvcCwxMDg0LDg0NywwLDExNQ.jpg",
      "images": [
        "https://mir-s3-cdn-cf.behance.net/project_modules/hd/d7f05b137862461.621311c2a89ea.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/d5801b137862461.621311c2a7ceb.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/f63f59137862461.621311c2a82d3.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/8eea55137862461.621311c2a909b.jpg"
      ],
      "description": "Concepto creativo de producto: ambientador con olor a Chocolatina JET, icónica marca colombiana. Diseño de empaque, identidad del producto y presentación visual del concepto. 130 visualizaciones en Behance.",
      "descriptionEn": "Creative product concept: air freshener with Chocolatina JET scent, iconic Colombian brand. Package design, product identity and visual concept presentation. 130 views on Behance.",
      "tags": [
        "Packaging",
        "Branding",
        "Concepto creativo",
        "Illustrator"
      ],
      "client": "Proyecto de concepto",
      "year": "2022",
      "role": "Diseñador Gráfico",
      "behanceUrl": "https://www.behance.net/gallery/137862461/Concepto-ambientador-olor-a-chocolatina-JET",
      "col": "col-4"
    }
  ];

const SKILLS = [
  { name: "Diseño Gráfico", level: 92 },
  { name: "UX/UI Design", level: 88 },
  { name: "Figma", level: 90 },
  { name: "HTML & CSS / Sass", level: 80 },
  { name: "Branding & Identidad", level: 88 },
  { name: "E-learning / Articulate", level: 78 }
];

const TOOLS = ["Figma","Adobe Illustrator","Photoshop","Adobe XD","InDesign","Corel Draw","After Effects","Premiere","Articulate Storyline","HTML","CSS","Sass","Webflow","IA (integración)"];

// ── EXPERIENCIA: descripciones completas del CV, sin resumir ──
const EXPERIENCE = [
  {
    period: "May 2025 – Dic 2026",
    title: "Diseñador Gráfico & Diseñador Web UX/UI",
    company: "H2A",
    desc: "Especialista en el diseño y estructuración de experiencias de aprendizaje virtual e inducciones corporativas, transformando contenidos complejos en materiales interactivos y visualmente atractivos. Responsable de la creación de piezas de marketing educativo (banners, mailing y redes sociales) en Adobe Illustrator, complementando esta labor con la maquetación de interfaces web mediante HTML y CSS. Integré herramientas de IA para optimizar los flujos de trabajo, logrando productos digitales innovadores que combinan la pedagogía visual con una implementación técnica eficiente y moderna."
  },
  {
    period: "Oct 2022 – May 2025",
    title: "Diseñador Web UX/UI",
    company: "BlueCaribu",
    desc: "Lideré la conceptualización y arquitectura de interfaces mediante el uso de Figma para la creación de prototipos de alta fidelidad. Ejecuté la maquetación técnica utilizando HTML y CSS (Sass), logrando optimizar la escalabilidad y el rendimiento de las plataformas internas de la compañía. Mi flujo de trabajo integró la IA como una herramienta estratégica para la generación de código eficiente y la aceleración de los ciclos de desarrollo, enfocándome siempre en la mejora continua de la experiencia de usuario para entregar productos digitales intuitivos y técnicamente robustos."
  },
  {
    period: "Jun 2023 – Dic 2023",
    title: "Diseñador Gráfico & Diseñador Web UX/UI",
    company: "Lookers",
    desc: "En Lookers, colaboraba estrechamente con diversos clientes de la empresa, desempeñando un papel clave en el diseño de elementos para redes sociales, campañas de mail marketing, banners web y la edición de videos. Además, llevaba a cabo análisis de experiencia de usuario y diseño de interfaz de usuario en las páginas de los clientes. Basándome en los resultados de estos análisis, implementaba rediseños que mejoraban significativamente la experiencia del usuario en dichas páginas."
  },
  {
    period: "May 2022 – Dic 2022",
    title: "Diseñador Gráfico",
    company: "Logyca",
    desc: "Lideré la creación y el despliegue de la identidad visual para canales digitales, incluyendo redes sociales, campañas de email marketing y el diseño estratégico de landing pages. Mi gestión se centró en el desarrollo de piezas gráficas de alto impacto bajo estándares corporativos rigurosos, garantizando una estética profesional en cada punto de contacto. Logré potenciar la presencia digital de la marca mediante soluciones visuales atractivas que equilibraron la funcionalidad con una comunicación visual efectiva."
  },
  {
    period: "May 2022 – Sep 2022",
    title: "Diseñador Web UX/UI",
    company: "Adasoft",
    desc: "Desarrollé prototipos de alta fidelidad mediante el uso avanzado de Figma y Webflow, traduciendo historias de usuario en interfaces funcionales y centradas en el humano. Ejecuté metodologías de investigación para identificar con precisión necesidades de información y puntos de dolor, transformando estos hallazgos en soluciones de diseño validadas que aseguraron la alineación entre los requerimientos técnicos y las expectativas reales de los usuarios finales."
  },
  {
    period: "Jun 2021 – May 2022",
    title: "Diseñador Gráfico",
    company: "Tech Education S.A.",
    desc: "Me desempeñé como diseñador de material e-learning utilizando el programa Articulate Storyline. Mi labor consistió en la creación de presentaciones de masters universitarios que incorporaban gráficos interactivos, actividades, videos e imágenes, centrándome especialmente en la experiencia del estudiante. Mi objetivo era desarrollar contenido interactivo e intuitivo que optimizara el proceso de aprendizaje."
  },
  {
    period: "Feb 2021 – Mar 2022",
    title: "Diseñador Gráfico",
    company: "Lujos la Gran Colombia",
    desc: "Me desempeñé como diseñador, especializándome en la creación de diseños a gran formato, que abarcaban desde vallas publicitarias hasta banners y diversas formas de publicidad. Además, tuve la responsabilidad de diseñar avisos reglamentarios y llevar a cabo proyectos de decoración de interiores utilizando vinilo y frost."
  },
  {
    period: "Oct 2020 – Feb 2021",
    title: "Diseñador Gráfico & Community Manager",
    company: "Agencia Item",
    desc: "Llevé a cabo estrategias publicitarias en Facebook Business y gestionando la interacción con los seguidores. Mi responsabilidad incluyó la ejecución de marketing de contenido, así como el diseño de materiales a gran formato, tarjetas de presentación, folletos y banners publicitarios."
  }
];

const EDUCATION = [
  {
    period: "2020 – 2022",
    title: "Tecnología en Producción Gráfica para Medios Publicitarios",
    company: "Politécnico Santa Fe de Bogotá",
    desc: "Tecnología en producción gráfica para medios publicitarios. Formación integral en comunicación visual, diseño editorial, producción de medios impresos y digitales."
  },
  {
    period: "2018 – 2019",
    title: "Técnico en Sistemas",
    company: "SENA",
    desc: "Formación técnica en sistemas computacionales, base tecnológica que complementa la visión técnica aplicada al desarrollo y maquetación de interfaces digitales."
  }
];

// ── CERTIFICACIONES ──────────────────────────────────────────
// Para agregar: { name, platform, year }
const CERTIFICATIONS = [
  { name: "Diseño UX/UI + Figma", platform: "Udemy", year: "2023" },
  { name: "Diseño UI con Figma", platform: "Udemy", year: "2023" },
  { name: "Adobe XD: Prototipos Profesionales", platform: "Udemy", year: "2022" },
  { name: "Introducción a Figma", platform: "Udemy", year: "2022" },
  { name: "Certificado en Desarrollo Web HTML y CSS", platform: "Udemy", year: "2022" },
  { name: "Técnicas avanzadas de styling: Sass y SCSS", platform: "Crehana", year: "2022" },
  { name: "Fundamentos de Marketing Digital", platform: "Google Activate", year: "2021" }
];

/* TRANSLATIONS */
/* Ajustes del sitio que no son ni proyecto ni texto: rutas de archivos.
   Van aquí para que se puedan cambiar desde el panel. */
const SITE = {
  portrait: "",
  portraitAlt: "Kevin Navarrete",
  cvUrl: "",

  /* Sección "Cómo trabajo con IA".
     Escrita a partir de lo que ya consta en la experiencia real —
     en H2A integró IA en los flujos de trabajo, en BlueCaribu la usó
     para generar código y acortar ciclos. Editable desde el panel. */
  /* ── CV con normas ATS ──────────────────────────────────────
     El titular y el perfil pesan más que el resto para un filtro
     automático, así que ahí van los términos principales. Las
     aptitudes van en texto plano y con el nombre exacto de cada
     herramienta: un filtro busca "Figma", no "herramientas de diseño".

     Todo lo que está aquí sale de la experiencia real de Kevin. Si se
     añade un término que no sabría defender en una entrevista, pasar
     el filtro deja de ser una ventaja. */
  cvHeadline: "Diseñador Gráfico y Diseñador UX/UI",
  cvHeadlineEn: "Graphic Designer and UX/UI Designer",

  cvSummary: "Diseñador gráfico y UX/UI con más de cinco años de experiencia en identidad visual, diseño de interfaces y contenido e-learning. Trabajo en Figma desde la investigación de usuarios y la arquitectura de información hasta wireframes y prototipos de alta fidelidad, y llevo la maquetación a HTML, CSS y Sass. Experiencia en sistemas de marca, diseño editorial, piezas para redes sociales, email marketing y landing pages. Integro herramientas de IA en el flujo de trabajo diario. Disponible para trabajo remoto desde Bogotá, Colombia (GMT-5).",
  cvSummaryEn: "Graphic and UX/UI designer with over five years of experience in visual identity, interface design and e-learning content. I work in Figma from user research and information architecture through to wireframes and high-fidelity prototypes, and take the build into HTML, CSS and Sass. Experience with brand systems, editorial design, social media assets, email marketing and landing pages. I use AI tools in my daily workflow. Available for remote work from Bogotá, Colombia (GMT-5).",

  cvSkills: [
    { grupo: "Diseño UX/UI",
      grupoEn: "UX/UI Design",
      items: "UX Design, UI Design, Investigación de usuarios (User Research), Arquitectura de información, Wireframing, Prototipado de alta fidelidad, Flujos de usuario, Rediseño de producto, Accesibilidad web (contraste y textos alternativos)" },
    { grupo: "Diseño gráfico y marca",
      grupoEn: "Graphic Design and Branding",
      items: "Identidad visual, Sistemas de marca, Manual de marca, Diseño de logotipo, Diseño editorial, Packaging, Piezas para redes sociales, Email marketing, Landing pages, Diseño publicitario" },
    { grupo: "Herramientas",
      grupoEn: "Tools",
      items: "Figma, Adobe Illustrator, Adobe Photoshop, Adobe XD, Adobe InDesign, After Effects, Premiere Pro, CorelDRAW, Webflow, Articulate Storyline" },
    { grupo: "Desarrollo front-end",
      grupoEn: "Front-end",
      items: "HTML5, CSS3, Sass, SCSS, Maquetación web" },
    { grupo: "E-learning",
      grupoEn: "E-learning",
      items: "Diseño instruccional, Articulate Storyline, Contenido interactivo, Inducciones corporativas" },
    { grupo: "Inteligencia artificial",
      grupoEn: "Artificial Intelligence",
      items: "Claude, ChatGPT, Gemini, Flujos de trabajo asistidos por IA, Generación de código asistida" }
  ],

  cvLanguages: "Español (nativo). Inglés (lectura técnica y documentación).",
  cvLanguagesEn: "Spanish (native). English (technical reading and documentation).",

  aiTools: ["Claude", "ChatGPT", "Gemini"],

  aiPractices: [
    {
      titulo: "Explorar y descartar rápido",
      tituloEn: "Explore and discard fast",
      texto: "Genero variantes de concepto y las descarto en minutos, no en días. La dirección de arte la decido yo; la IA solo acelera llegar a la ruta que funciona.",
      textoEn: "I can put up concept variants and throw them out in minutes instead of days. The art-direction call is mine; AI just gets me to the one that works faster."
    },
    {
      titulo: "De Figma a código",
      tituloEn: "From Figma to code",
      texto: "Maqueto interfaces en HTML, CSS y Sass con apoyo de IA. En BlueCaribu eso acortó los ciclos de desarrollo de las plataformas internas de la compañía.",
      textoEn: "I build interfaces in HTML, CSS and Sass with AI helping. At BlueCaribu that cut down the development cycles on the company's internal platforms."
    },
    {
      titulo: "Contenido complejo, material claro",
      tituloEn: "Complex content, clear material",
      texto: "En H2A convertí documentación densa en experiencias de aprendizaje interactivas. La IA ayudaba a estructurar y redactar; el criterio pedagógico y la jerarquía visual eran míos.",
      textoEn: "At H2A I turned dense documentation into interactive learning material. AI helped me structure and draft it; how it taught and how it read were my call."
    },
    {
      titulo: "Revisión, no sustitución",
      tituloEn: "Review, not replacement",
      texto: "La uso para revisar contrastes, textos alternativos y consistencia antes de entregar. Encuentra lo que se me pasa; decidir qué se corrige sigue siendo mi trabajo.",
      textoEn: "I run it over contrast, alt text and consistency before I hand anything off. It catches what I miss; deciding what gets fixed is still my job."
    }
  ],

  aiLimit: "No entrego imagen ni texto generado sin revisarlo. La identidad de una marca, las decisiones de accesibilidad y lo que se le promete a un usuario no se delegan.",
  aiLimitEn: "Nothing generated goes out without me reading it first. A brand's identity, accessibility calls and whatever we promise a user — none of that gets handed over."
};

const i18n = {
  es: {
    "nav.projects": "Proyectos",
    "nav.about": "Sobre mí",
    "nav.cv": "CV",
    "nav.ia": "IA",
    "ia.label": "Cómo trabajo con IA",
    "ia.title": "La IA hace la parte mecánica. El criterio sigue siendo mío",
    "ia.sub": "Llevo dos años con estas herramientas en el día a día. Esto es lo que hacen de verdad por mí, y lo que sigo decidiendo yo.",
    "ia.tools": "Herramientas",
    "ia.limit_label": "Dónde no la uso",
    "nav.contact": "Contacto",
    "hero.available": "Disponible para trabajo remoto · Bogotá, Colombia (GMT-5)",
    "hero.role": "Diseñador gráfico y UX/UI",
    "hero.sub": "Trabajo el sistema completo: del manual de marca al prototipo funcional. Cinco años construyendo identidades, interfaces y contenidos e-learning para equipos como BlueCaribu, Logyca, Lookers y H2A.",
    "hero.cta1": "Ver proyectos",
    "hero.cta2": "Hablemos",
    "projects.label": "Portafolio",
    "projects.title": "Trabajo seleccionado",
    "projects.sub": "Primero los encargos de cliente, después las piezas de concepto. Cada una va etiquetada, para que sepas qué estás viendo.",
    "projects.all": "Todos",
    "about.label": "Sobre mí",
    "about.title": "Diseño sistemas, no piezas sueltas",
    "about.p1": "Soy Kevin Navarrete, diseñador gráfico y UX/UI con más de 5 años de experiencia creando identidades visuales, interfaces digitales y materiales e-learning que conectan marcas con sus audiencias.",
    "about.p2": "He colaborado con empresas como BlueCaribu, Logyca, Lookers y H2A, liderando desde la conceptualización de sistemas de marca hasta el desarrollo técnico de interfaces con HTML, CSS y Figma. Integro la inteligencia artificial como herramienta estratégica en mi flujo de trabajo.",
    "about.p3": "La parte que más me interesa es esa en la que un material denso y enredado tiene que acabar siendo algo que alguien pueda seguir sin esfuerzo. Fue buena parte de mi trabajo en H2A.",
    "about.skills": "Habilidades",
    "about.tools": "Herramientas",
    "cv.label": "Trayectoria",
    "cv.title": "Experiencia y formación",
    "cv.sub": "Dónde he trabajado y qué estudié.",
    "cv.experience": "Experiencia",
    "cv.education": "Formación",
    "cv.certs": "Certificaciones",
    "cv.download": "Ver CV completo",
    "contact.label": "Contacto",
    "contact.title": "Hablemos",
    "contact.sub": "¿Buscas un diseñador o quieres hablar de un proyecto? Escríbeme. Respondo en menos de un día.",
    "contact.email": "Correo",
    "contact.subject": "Motivo",
    "contact.opt_empleo": "Oferta de empleo",
    "contact.opt_freelance": "Proyecto freelance",
    "contact.opt_colab": "Colaboración",
    "contact.opt_otro": "Otro",
    "contact.required": "Este campo es obligatorio.",
    "contact.bademail": "Revisa el correo: falta algo.",
    "contact.sending": "Enviando…",
    "contact.failed": "No se pudo enviar. Escríbeme directamente a",
    "contact.name": "Nombre",
    "contact.email_label": "Correo",
    "contact.message": "Mensaje",
    "contact.success": "Mensaje enviado. Te respondo en menos de 24 horas.",
    "contact.send": "Enviar mensaje",
    "modal.client": "Cliente",
    "modal.year": "Año",
    "modal.role": "Rol",
    "footer.rights": "Todos los derechos reservados."
  },
  en: {
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.cv": "CV",
    "nav.ia": "AI",
    "ia.label": "How I work with AI",
    "ia.title": "AI does the mechanical part. The judgement is still mine",
    "ia.sub": "Two years with these tools in my day-to-day. Here is what they actually do for me, and what I still decide myself.",
    "ia.tools": "Tools",
    "ia.limit_label": "Where I don't use it",
    "nav.contact": "Contact",
    "hero.available": "Open to remote work · Bogotá, Colombia (GMT-5)",
    "hero.role": "Graphic & UX/UI designer",
    "hero.sub": "I work across the whole thing — from the brand manual to a prototype you can click through. Five years building identities, interfaces and e-learning for teams like BlueCaribu, Logyca, Lookers and H2A.",
    "hero.cta1": "View projects",
    "hero.cta2": "Let's talk",
    "projects.label": "Portfolio",
    "projects.title": "Selected work",
    "projects.sub": "Client work first, concept pieces after. Each one is labelled, so you know what you are looking at.",
    "projects.all": "All",
    "about.label": "About me",
    "about.title": "I design systems, not one-off pieces",
    "about.p1": "I'm Kevin Navarrete, a graphic and UX/UI designer. For the past five years I have been building visual identities, digital interfaces and e-learning material for brands and the people who end up using them.",
    "about.p2": "I have worked with BlueCaribu, Logyca, Lookers and H2A, taking brand systems from the first sketch through to the interfaces themselves — designed in Figma, then built in HTML and CSS. AI is part of how I work, not a label I stick on it.",
    "about.p3": "The part I like best is the one where dense, tangled material has to turn into something a person can follow without effort. That was a good share of my work at H2A.",
    "about.skills": "Skills",
    "about.tools": "Tools",
    "cv.label": "Background",
    "cv.title": "Experience and education",
    "cv.sub": "Where I have worked, and what I studied.",
    "cv.experience": "Experience",
    "cv.education": "Education",
    "cv.certs": "Certifications",
    "cv.download": "View full CV",
    "contact.label": "Contact",
    "contact.title": "Let's talk",
    "contact.sub": "Hiring, or want to talk through a project? Write to me — I answer within a day.",
    "contact.email": "Email",
    "contact.subject": "Reason",
    "contact.opt_empleo": "Job opportunity",
    "contact.opt_freelance": "Freelance project",
    "contact.opt_colab": "Collaboration",
    "contact.opt_otro": "Something else",
    "contact.required": "This one is required.",
    "contact.bademail": "That email address does not look right.",
    "contact.sending": "Sending…",
    "contact.failed": "That did not go through. Write to me directly at",
    "contact.name": "Name",
    "contact.email_label": "Email",
    "contact.message": "Message",
    "contact.success": "Sent. I answer within a day.",
    "contact.send": "Send message",
    "modal.client": "Client",
    "modal.year": "Year",
    "modal.role": "Role",
    "footer.rights": "All rights reserved."
  }
};

/* ============================================================
   Runtime — lo guardado en el servidor manda; si no hay nada,
   valen los valores por defecto de arriba.
============================================================ */

/* Lo rellena setRemoto() antes de pintar. Se mantiene en memoria y
   no en localStorage: así todos los visitantes ven lo mismo, que era
   justo lo que fallaba antes. */
let REMOTO = {};

function setRemoto(datos) { REMOTO = datos || {}; }

function getProjects()      { return REMOTO.projects   || PROJECTS; }
function getSkills()        { return REMOTO.skills     || SKILLS; }
function getTools()         { return REMOTO.tools      || TOOLS; }
function getExperience()    { return REMOTO.experience || EXPERIENCE; }
function getEducation()     { return REMOTO.education  || EDUCATION; }
function getCertifications(){ return REMOTO.certs      || CERTIFICATIONS; }
function getI18n()          { return REMOTO.i18n       || i18n; }
function getSite()          { return Object.assign({}, SITE, REMOTO.site || {}); }

/* Guarda de inmediato: no hay borrador ni paso de publicación.
   Se actualiza primero en memoria para que la interfaz responda ya,
   y si el servidor rechaza, quien llama muestra el error. */
async function saveSection(key, value) {
  REMOTO[key] = value;
  return guardarRemoto(key, value);
}
