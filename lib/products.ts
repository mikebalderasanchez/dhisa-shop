export type ProductCategory =
  | "carburo"
  | "maquinaria"
  | "accesorios"
  | "corte-hss"
  | "medicion"
  | "sujecion";

export type ProductAvailability = "in_stock" | "out_of_stock" | "preorder";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  sku: string;
  description: string;
  specs: Record<string, string>;
  price: number;
  availability: ProductAvailability;
  image: string;
};

export const CATEGORIES: {
  id: ProductCategory;
  label: string;
  description: string;
}[] = [
  {
    id: "carburo",
    label: "Carburo",
    description: "Herramientas de alto rendimiento",
  },
  {
    id: "maquinaria",
    label: "Maquinaria",
    description: "Equipos CNC y convencional",
  },
  {
    id: "accesorios",
    label: "Accesorios",
    description: "Complementos y refacciones",
  },
  {
    id: "corte-hss",
    label: "Corte HSS",
    description: "Acero de alta velocidad",
  },
  {
    id: "medicion",
    label: "Medición",
    description: "Metrología de precisión",
  },
  {
    id: "sujecion",
    label: "Sujeción",
    description: "Sistemas de fijación",
  },
];

export function getCategoryLabel(category: ProductCategory): string {
  return CATEGORIES.find((c) => c.id === category)?.label ?? category;
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(price);
}

export function getAvailabilityLabel(
  availability: ProductAvailability,
): string {
  switch (availability) {
    case "in_stock":
      return "En existencia";
    case "out_of_stock":
      return "Agotado";
    case "preorder":
      return "Bajo pedido";
  }
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function searchProducts(
  query: string,
  category?: ProductCategory | null,
): Product[] {
  const q = query.trim().toLowerCase();
  return products.filter((p) => {
    if (category && p.category !== category) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      getCategoryLabel(p.category).toLowerCase().includes(q)
    );
  });
}

export const products: Product[] = [
  {
    id: "p001",
    slug: "2-filos-fraccional-recta",
    name: "Cortador vertical 2 filos fraccional recta",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-001",
    description:
      "Cortador vertical 2 filos fraccional recta de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Fraccional",
    "Filos": "2",
    "Origen": "Catálogo DHISA",
    },
    price: 1090,
    availability: "preorder",
    image: "/shop/products/2-filos-fraccional-recta.png",
  },
  {
    id: "p002",
    slug: "2-filos-fraccional-zanco-de-1-2",
    name: "Cortador vertical 2 filos fraccional zanco de 1/2",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-002",
    description:
      "Cortador vertical 2 filos fraccional zanco de 1/2 de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Fraccional",
    "Filos": "2",
    "Origen": "Catálogo DHISA",
    },
    price: 1340,
    availability: "in_stock",
    image: "/shop/products/2-filos-fraccional-zanco-de-1-2.png",
  },
  {
    id: "p003",
    slug: "2-filos-fraccional-zanco-recto",
    name: "Cortador vertical 2 filos fraccional zanco recto",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-003",
    description:
      "Cortador vertical 2 filos fraccional zanco recto de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Fraccional",
    "Filos": "2",
    "Origen": "Catálogo DHISA",
    },
    price: 1265,
    availability: "in_stock",
    image: "/shop/products/2-filos-fraccional-zanco-recto.png",
  },
  {
    id: "p004",
    slug: "2-filos-metrica-recta",
    name: "Cortador vertical 2 filos métrica recta",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-004",
    description:
      "Cortador vertical 2 filos métrica recta de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Métrico",
    "Filos": "2",
    "Origen": "Catálogo DHISA",
    },
    price: 1540,
    availability: "in_stock",
    image: "/shop/products/2-filos-metrica-recta.png",
  },
  {
    id: "p005",
    slug: "2-filos-metrica-zanco-de-1-2",
    name: "Cortador vertical 2 filos métrica zanco de 1/2",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-005",
    description:
      "Cortador vertical 2 filos métrica zanco de 1/2 de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Métrico",
    "Filos": "2",
    "Origen": "Catálogo DHISA",
    },
    price: 1740,
    availability: "in_stock",
    image: "/shop/products/2-filos-metrica-zanco-de-1-2.png",
  },
  {
    id: "p006",
    slug: "2-filos-metrica-zanco-recto",
    name: "Cortador vertical 2 filos métrica zanco recto",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-006",
    description:
      "Cortador vertical 2 filos métrica zanco recto de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Métrico",
    "Filos": "2",
    "Origen": "Catálogo DHISA",
    },
    price: 1190,
    availability: "in_stock",
    image: "/shop/products/2-filos-metrica-zanco-recto.png",
  },
  {
    id: "p007",
    slug: "2-filos-numerica-de-centros-tialn",
    name: "Cortador vertical 2 filos numérica de centros TiAlN",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-007",
    description:
      "Cortador vertical 2 filos numérica de centros TiAlN de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "TiAlN",
    "Filos": "2",
    "Origen": "Catálogo DHISA",
    },
    price: 1240,
    availability: "in_stock",
    image: "/shop/products/2-filos-numerica-de-centros-tialn.png",
  },
  {
    id: "p008",
    slug: "2-filos-numerica-de-centros",
    name: "Cortador vertical 2 filos numérica de centros",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-008",
    description:
      "Cortador vertical 2 filos numérica de centros de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Filos": "2",
    "Origen": "Catálogo DHISA",
    },
    price: 1115,
    availability: "in_stock",
    image: "/shop/products/2-filos-numerica-de-centros.png",
  },
  {
    id: "p009",
    slug: "4-filos-fraccional-bola-nano",
    name: "Cortador vertical 4 filos fraccional bola nano",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-009",
    description:
      "Cortador vertical 4 filos fraccional bola nano de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "Nano",
    "Sistema": "Fraccional",
    "Filos": "4",
    "Geometría": "Bola",
    "Origen": "Catálogo DHISA",
    },
    price: 1665,
    availability: "in_stock",
    image: "/shop/products/4-filos-fraccional-bola-nano.png",
  },
  {
    id: "p010",
    slug: "4-filos-fraccional-bola-tialn",
    name: "Cortador vertical 4 filos fraccional bola TiAlN",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-010",
    description:
      "Cortador vertical 4 filos fraccional bola TiAlN de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "TiAlN",
    "Sistema": "Fraccional",
    "Filos": "4",
    "Geometría": "Bola",
    "Origen": "Catálogo DHISA",
    },
    price: 915,
    availability: "in_stock",
    image: "/shop/products/4-filos-fraccional-bola-tialn.png",
  },
  {
    id: "p011",
    slug: "4-filos-fraccional-con-radio-en-las-esquinas-tialn",
    name: "Cortador vertical 4 filos fraccional con radio en las esquinas TiAlN",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-011",
    description:
      "Cortador vertical 4 filos fraccional con radio en las esquinas TiAlN de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "TiAlN",
    "Sistema": "Fraccional",
    "Filos": "4",
    "Origen": "Catálogo DHISA",
    },
    price: 1240,
    availability: "in_stock",
    image: "/shop/products/4-filos-fraccional-con-radio-en-las-esquinas-tialn.png",
  },
  {
    id: "p012",
    slug: "4-filos-fraccional-plano-nano",
    name: "Cortador vertical 4 filos fraccional plano nano",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-012",
    description:
      "Cortador vertical 4 filos fraccional plano nano de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "Nano",
    "Sistema": "Fraccional",
    "Filos": "4",
    "Geometría": "Plano",
    "Origen": "Catálogo DHISA",
    },
    price: 1615,
    availability: "in_stock",
    image: "/shop/products/4-filos-fraccional-plano-nano.png",
  },
  {
    id: "p013",
    slug: "4-filos-fraccional-plano-tialn",
    name: "Cortador vertical 4 filos fraccional plano TiAlN",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-013",
    description:
      "Cortador vertical 4 filos fraccional plano TiAlN de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "TiAlN",
    "Sistema": "Fraccional",
    "Filos": "4",
    "Geometría": "Plano",
    "Origen": "Catálogo DHISA",
    },
    price: 1115,
    availability: "in_stock",
    image: "/shop/products/4-filos-fraccional-plano-tialn.png",
  },
  {
    id: "p014",
    slug: "4-filos-metrico-bola-nano",
    name: "Cortador vertical 4 filos métrico bola nano",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-014",
    description:
      "Cortador vertical 4 filos métrico bola nano de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "Nano",
    "Sistema": "Métrico",
    "Filos": "4",
    "Geometría": "Bola",
    "Origen": "Catálogo DHISA",
    },
    price: 1640,
    availability: "in_stock",
    image: "/shop/products/4-filos-metrico-bola-nano.png",
  },
  {
    id: "p015",
    slug: "4-filos-metrico-bola-tialn",
    name: "Cortador vertical 4 filos métrico bola TiAlN",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-015",
    description:
      "Cortador vertical 4 filos métrico bola TiAlN de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "TiAlN",
    "Sistema": "Métrico",
    "Filos": "4",
    "Geometría": "Bola",
    "Origen": "Catálogo DHISA",
    },
    price: 1540,
    availability: "in_stock",
    image: "/shop/products/4-filos-metrico-bola-tialn.png",
  },
  {
    id: "p016",
    slug: "4-filos-metrico-con-radio-en-las-esquinas-tialn",
    name: "Cortador vertical 4 filos métrico con radio en las esquinas TiAlN",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-016",
    description:
      "Cortador vertical 4 filos métrico con radio en las esquinas TiAlN de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "TiAlN",
    "Sistema": "Métrico",
    "Filos": "4",
    "Origen": "Catálogo DHISA",
    },
    price: 1565,
    availability: "in_stock",
    image: "/shop/products/4-filos-metrico-con-radio-en-las-esquinas-tialn.png",
  },
  {
    id: "p017",
    slug: "4-filos-metrico-largo-bola-tialn",
    name: "Cortador vertical 4 filos métrico largo bola TiAlN",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-017",
    description:
      "Cortador vertical 4 filos métrico largo bola TiAlN de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "TiAlN",
    "Sistema": "Métrico",
    "Filos": "4",
    "Geometría": "Bola",
    "Origen": "Catálogo DHISA",
    },
    price: 1240,
    availability: "in_stock",
    image: "/shop/products/4-filos-metrico-largo-bola-tialn.png",
  },
  {
    id: "p018",
    slug: "4-filos-metrico-largo-plano-tialn",
    name: "Cortador vertical 4 filos métrico largo plano TiAlN",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-018",
    description:
      "Cortador vertical 4 filos métrico largo plano TiAlN de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "TiAlN",
    "Sistema": "Métrico",
    "Filos": "4",
    "Geometría": "Plano",
    "Origen": "Catálogo DHISA",
    },
    price: 1215,
    availability: "preorder",
    image: "/shop/products/4-filos-metrico-largo-plano-tialn.png",
  },
  {
    id: "p019",
    slug: "4-filos-metrico-plano-nano",
    name: "Cortador vertical 4 filos métrico plano nano",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-019",
    description:
      "Cortador vertical 4 filos métrico plano nano de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "Nano",
    "Sistema": "Métrico",
    "Filos": "4",
    "Geometría": "Plano",
    "Origen": "Catálogo DHISA",
    },
    price: 1490,
    availability: "in_stock",
    image: "/shop/products/4-filos-metrico-plano-nano.png",
  },
  {
    id: "p020",
    slug: "4-filos-metrico-plano-tialn",
    name: "Cortador vertical 4 filos métrico plano TiAlN",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-020",
    description:
      "Cortador vertical 4 filos métrico plano TiAlN de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "TiAlN",
    "Sistema": "Métrico",
    "Filos": "4",
    "Geometría": "Plano",
    "Origen": "Catálogo DHISA",
    },
    price: 1690,
    availability: "in_stock",
    image: "/shop/products/4-filos-metrico-plano-tialn.png",
  },
  {
    id: "p021",
    slug: "6-filos-fraccional-60-tialn",
    name: "Cortador vertical 6 filos fraccional 60 TiAlN",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-021",
    description:
      "Cortador vertical 6 filos fraccional 60 TiAlN de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "TiAlN",
    "Sistema": "Fraccional",
    "Filos": "6",
    "Ángulo": "60°",
    "Origen": "Catálogo DHISA",
    },
    price: 1790,
    availability: "in_stock",
    image: "/shop/products/6-filos-fraccional-60-tialn.png",
  },
  {
    id: "p022",
    slug: "6-filos-fraccional-82-tialn",
    name: "Cortador vertical 6 filos fraccional 82 TiAlN",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-022",
    description:
      "Cortador vertical 6 filos fraccional 82 TiAlN de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "TiAlN",
    "Sistema": "Fraccional",
    "Filos": "6",
    "Ángulo": "82°",
    "Origen": "Catálogo DHISA",
    },
    price: 1615,
    availability: "in_stock",
    image: "/shop/products/6-filos-fraccional-82-tialn.png",
  },
  {
    id: "p023",
    slug: "6-filos-fraccional-90-tialn",
    name: "Cortador vertical 6 filos fraccional 90 TiAlN",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-023",
    description:
      "Cortador vertical 6 filos fraccional 90 TiAlN de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Recubrimiento": "TiAlN",
    "Sistema": "Fraccional",
    "Filos": "6",
    "Ángulo": "90°",
    "Origen": "Catálogo DHISA",
    },
    price: 1690,
    availability: "in_stock",
    image: "/shop/products/6-filos-fraccional-90-tialn.png",
  },
  {
    id: "p024",
    slug: "avellanador-de-carburo",
    name: "Avellanador de carburo",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-024",
    description:
      "Avellanador de carburo de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Maquinado industrial",
    "Origen": "Catálogo DHISA",
    },
    price: 940,
    availability: "out_of_stock",
    image: "/shop/products/avellanador-de-carburo.png",
  },
  {
    id: "p025",
    slug: "banda-sierra-cinta-teki-4-6",
    name: "Banda sierra cinta Teki 4 6",
    brand: "Teki",
    category: "corte-hss",
    sku: "DH-CO-025",
    description:
      "Banda sierra cinta Teki 4 6 de la línea Teki para aplicaciones industriales de corte HSS / sierra. Producto del catálogo DHISA.",
    specs: {
    "Paso": "4/6 TPI",
    "Origen": "Catálogo DHISA",
    },
    price: 970,
    availability: "in_stock",
    image: "/shop/products/banda-sierra-cinta-teki-4-6.png",
  },
  {
    id: "p026",
    slug: "banda-sierra-cinta-teki-5-8",
    name: "Banda sierra cinta Teki 5 8",
    brand: "Teki",
    category: "corte-hss",
    sku: "DH-CO-026",
    description:
      "Banda sierra cinta Teki 5 8 de la línea Teki para aplicaciones industriales de corte HSS / sierra. Producto del catálogo DHISA.",
    specs: {
    "Paso": "5/8 TPI",
    "Origen": "Catálogo DHISA",
    },
    price: 995,
    availability: "in_stock",
    image: "/shop/products/banda-sierra-cinta-teki-5-8.png",
  },
  {
    id: "p027",
    slug: "banda-sierra-cinta-teki-6-10",
    name: "Banda sierra cinta Teki 6 10",
    brand: "Teki",
    category: "corte-hss",
    sku: "DH-CO-027",
    description:
      "Banda sierra cinta Teki 6 10 de la línea Teki para aplicaciones industriales de corte HSS / sierra. Producto del catálogo DHISA.",
    specs: {
    "Paso": "6/10 TPI",
    "Origen": "Catálogo DHISA",
    },
    price: 970,
    availability: "in_stock",
    image: "/shop/products/banda-sierra-cinta-teki-6-10.png",
  },
  {
    id: "p028",
    slug: "boquillas",
    name: "Boquillas",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-028",
    description:
      "Boquillas de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Sujeción CNC",
    "Origen": "Catálogo DHISA",
    },
    price: 1350,
    availability: "in_stock",
    image: "/shop/products/boquillas.png",
  },
  {
    id: "p029",
    slug: "broca-de-carburo",
    name: "Broca de carburo",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-029",
    description:
      "Broca de carburo de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Maquinado industrial",
    "Origen": "Catálogo DHISA",
    },
    price: 1165,
    availability: "in_stock",
    image: "/shop/products/broca-de-carburo.png",
  },
  {
    id: "p030",
    slug: "broca-hss",
    name: "Broca HSS",
    brand: "Nachi",
    category: "corte-hss",
    sku: "DH-CO-030",
    description:
      "Broca HSS de la línea Nachi para aplicaciones industriales de corte HSS / sierra. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Maquinado industrial",
    "Origen": "Catálogo DHISA",
    },
    price: 770,
    availability: "in_stock",
    image: "/shop/products/broca-hss.png",
  },
  {
    id: "p031",
    slug: "buril-con-pastilla-de-carburo",
    name: "Buril con pastilla de carburo",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-031",
    description:
      "Buril con pastilla de carburo de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Maquinado industrial",
    "Origen": "Catálogo DHISA",
    },
    price: 1615,
    availability: "in_stock",
    image: "/shop/products/buril-con-pastilla-de-carburo.png",
  },
  {
    id: "p032",
    slug: "cono-cat40-para-boquilla-tipo-er16",
    name: "Cono CAT40 para boquilla tipo ER16",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-032",
    description:
      "Cono CAT40 para boquilla tipo ER16 de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Serie": "ER16",
    "Cono": "CAT40",
    "Origen": "Catálogo DHISA",
    },
    price: 1225,
    availability: "in_stock",
    image: "/shop/products/cono-cat40-para-boquilla-tipo-er16.png",
  },
  {
    id: "p033",
    slug: "cono-cat40-para-boquilla-er16",
    name: "Cono CAT40 para boquilla ER16",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-033",
    description:
      "Cono CAT40 para boquilla ER16 de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Serie": "ER16",
    "Cono": "CAT40",
    "Origen": "Catálogo DHISA",
    },
    price: 1425,
    availability: "in_stock",
    image: "/shop/products/cono-cat40-para-boquilla-er16.png",
  },
  {
    id: "p034",
    slug: "cono-cat40-para-boquilla-er32",
    name: "Cono CAT40 para boquilla ER32",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-034",
    description:
      "Cono CAT40 para boquilla ER32 de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Serie": "ER32",
    "Cono": "CAT40",
    "Origen": "Catálogo DHISA",
    },
    price: 1025,
    availability: "in_stock",
    image: "/shop/products/cono-cat40-para-boquilla-er32.png",
  },
  {
    id: "p035",
    slug: "cortador-vertical-de-carburo",
    name: "Cortador vertical de carburo",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-035",
    description:
      "Cortador vertical de carburo de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Maquinado industrial",
    "Origen": "Catálogo DHISA",
    },
    price: 890,
    availability: "preorder",
    image: "/shop/products/cortador-vertical-de-carburo.png",
  },
  {
    id: "p036",
    slug: "er11-fraccional",
    name: "Juego de boquillas ER11 fraccional",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-036",
    description:
      "Juego de boquillas ER11 fraccional de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Fraccional",
    "Serie": "ER11",
    "Origen": "Catálogo DHISA",
    },
    price: 650,
    availability: "in_stock",
    image: "/shop/products/er11-fraccional.png",
  },
  {
    id: "p037",
    slug: "er11-metrica",
    name: "Juego de boquillas ER11 métrica",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-037",
    description:
      "Juego de boquillas ER11 métrica de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Métrico",
    "Serie": "ER11",
    "Origen": "Catálogo DHISA",
    },
    price: 1550,
    availability: "in_stock",
    image: "/shop/products/er11-metrica.png",
  },
  {
    id: "p038",
    slug: "er16-fraccional",
    name: "Juego de boquillas ER16 fraccional",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-038",
    description:
      "Juego de boquillas ER16 fraccional de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Fraccional",
    "Serie": "ER16",
    "Origen": "Catálogo DHISA",
    },
    price: 1275,
    availability: "in_stock",
    image: "/shop/products/er16-fraccional.png",
  },
  {
    id: "p039",
    slug: "er16-metrica",
    name: "Juego de boquillas ER16 métrica",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-039",
    description:
      "Juego de boquillas ER16 métrica de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Métrico",
    "Serie": "ER16",
    "Origen": "Catálogo DHISA",
    },
    price: 875,
    availability: "in_stock",
    image: "/shop/products/er16-metrica.png",
  },
  {
    id: "p040",
    slug: "er20-fraccional",
    name: "Juego de boquillas ER20 fraccional",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-040",
    description:
      "Juego de boquillas ER20 fraccional de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Fraccional",
    "Serie": "ER20",
    "Origen": "Catálogo DHISA",
    },
    price: 1450,
    availability: "in_stock",
    image: "/shop/products/er20-fraccional.png",
  },
  {
    id: "p041",
    slug: "er20-metrica",
    name: "Juego de boquillas ER20 métrica",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-041",
    description:
      "Juego de boquillas ER20 métrica de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Métrico",
    "Serie": "ER20",
    "Origen": "Catálogo DHISA",
    },
    price: 1200,
    availability: "in_stock",
    image: "/shop/products/er20-metrica.png",
  },
  {
    id: "p042",
    slug: "er25-fraccional",
    name: "Juego de boquillas ER25 fraccional",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-042",
    description:
      "Juego de boquillas ER25 fraccional de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Fraccional",
    "Serie": "ER25",
    "Origen": "Catálogo DHISA",
    },
    price: 1150,
    availability: "in_stock",
    image: "/shop/products/er25-fraccional.png",
  },
  {
    id: "p043",
    slug: "er25-metrica",
    name: "Juego de boquillas ER25 métrica",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-043",
    description:
      "Juego de boquillas ER25 métrica de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Métrico",
    "Serie": "ER25",
    "Origen": "Catálogo DHISA",
    },
    price: 1450,
    availability: "in_stock",
    image: "/shop/products/er25-metrica.png",
  },
  {
    id: "p044",
    slug: "er32-fraccional",
    name: "Juego de boquillas ER32 fraccional",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-044",
    description:
      "Juego de boquillas ER32 fraccional de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Fraccional",
    "Serie": "ER32",
    "Origen": "Catálogo DHISA",
    },
    price: 775,
    availability: "in_stock",
    image: "/shop/products/er32-fraccional.png",
  },
  {
    id: "p045",
    slug: "er32-metrica",
    name: "Juego de boquillas ER32 métrica",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-045",
    description:
      "Juego de boquillas ER32 métrica de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Métrico",
    "Serie": "ER32",
    "Origen": "Catálogo DHISA",
    },
    price: 1325,
    availability: "in_stock",
    image: "/shop/products/er32-metrica.png",
  },
  {
    id: "p046",
    slug: "er40-fraccional",
    name: "Juego de boquillas ER40 fraccional",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-046",
    description:
      "Juego de boquillas ER40 fraccional de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Fraccional",
    "Serie": "ER40",
    "Origen": "Catálogo DHISA",
    },
    price: 700,
    availability: "in_stock",
    image: "/shop/products/er40-fraccional.png",
  },
  {
    id: "p047",
    slug: "er40-metrica",
    name: "Juego de boquillas ER40 métrica",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-047",
    description:
      "Juego de boquillas ER40 métrica de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Métrico",
    "Serie": "ER40",
    "Origen": "Catálogo DHISA",
    },
    price: 1550,
    availability: "out_of_stock",
    image: "/shop/products/er40-metrica.png",
  },
  {
    id: "p048",
    slug: "extencion-er-1",
    name: "Extensión ER1",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-048",
    description:
      "Extensión ER1 de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Sujeción CNC",
    "Origen": "Catálogo DHISA",
    },
    price: 1325,
    availability: "in_stock",
    image: "/shop/products/extencion-er-1.png",
  },
  {
    id: "p049",
    slug: "extencion-er",
    name: "Extensión ER",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-049",
    description:
      "Extensión ER de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Sujeción CNC",
    "Origen": "Catálogo DHISA",
    },
    price: 1175,
    availability: "in_stock",
    image: "/shop/products/extencion-er.png",
  },
  {
    id: "p050",
    slug: "maneral",
    name: "Maneral",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-050",
    description:
      "Maneral de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Sujeción CNC",
    "Origen": "Catálogo DHISA",
    },
    price: 1050,
    availability: "in_stock",
    image: "/shop/products/maneral.png",
  },
  {
    id: "p051",
    slug: "para-dado-tarraja",
    name: "Maneral para dado tarraja",
    brand: "Nachi",
    category: "corte-hss",
    sku: "DH-CO-051",
    description:
      "Maneral para dado tarraja de la línea Nachi para aplicaciones industriales de corte HSS / sierra. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Maquinado industrial",
    "Origen": "Catálogo DHISA",
    },
    price: 1120,
    availability: "in_stock",
    image: "/shop/products/para-dado-tarraja.png",
  },
  {
    id: "p052",
    slug: "para-machuelo",
    name: "Maneral para machuelo",
    brand: "Nachi",
    category: "corte-hss",
    sku: "DH-CO-052",
    description:
      "Maneral para machuelo de la línea Nachi para aplicaciones industriales de corte HSS / sierra. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Maquinado industrial",
    "Origen": "Catálogo DHISA",
    },
    price: 920,
    availability: "preorder",
    image: "/shop/products/para-machuelo.png",
  },
  {
    id: "p053",
    slug: "portaboquillas",
    name: "Portaboquillas",
    brand: "Bilz",
    category: "sujecion",
    sku: "DH-SU-053",
    description:
      "Portaboquillas de la línea Bilz para aplicaciones industriales de sujeción y portaherramientas. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Sujeción CNC",
    "Origen": "Catálogo DHISA",
    },
    price: 1025,
    availability: "in_stock",
    image: "/shop/products/portaboquillas.png",
  },
  {
    id: "p054",
    slug: "recta-fraccional",
    name: "Rima recta fraccional",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-054",
    description:
      "Rima recta fraccional de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Fraccional",
    "Origen": "Catálogo DHISA",
    },
    price: 1490,
    availability: "in_stock",
    image: "/shop/products/recta-fraccional.png",
  },
  {
    id: "p055",
    slug: "recta-metrica",
    name: "Rima recta métrica",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-055",
    description:
      "Rima recta métrica de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Sistema": "Métrico",
    "Origen": "Catálogo DHISA",
    },
    price: 1390,
    availability: "in_stock",
    image: "/shop/products/recta-metrica.png",
  },
  {
    id: "p056",
    slug: "rima-de-carburo",
    name: "Rima de carburo",
    brand: "MasterCut",
    category: "carburo",
    sku: "DH-CA-056",
    description:
      "Rima de carburo de la línea MasterCut para aplicaciones industriales de corte en carburo. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Maquinado industrial",
    "Origen": "Catálogo DHISA",
    },
    price: 1590,
    availability: "in_stock",
    image: "/shop/products/rima-de-carburo.png",
  },
  {
    id: "p057",
    slug: "segueta-bimetalica",
    name: "Segueta bimetálica",
    brand: "Teki",
    category: "corte-hss",
    sku: "DH-CO-057",
    description:
      "Segueta bimetálica de la línea Teki para aplicaciones industriales de corte HSS / sierra. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Maquinado industrial",
    "Origen": "Catálogo DHISA",
    },
    price: 495,
    availability: "in_stock",
    image: "/shop/products/segueta-bimetalica.png",
  },
  {
    id: "p058",
    slug: "sistema-tekui-fondo-blanco",
    name: "Sistema Teki banda sierra",
    brand: "Teki",
    category: "corte-hss",
    sku: "DH-CO-058",
    description:
      "Sistema Teki banda sierra de la línea Teki para aplicaciones industriales de corte HSS / sierra. Producto del catálogo DHISA.",
    specs: {
    "Aplicación": "Maquinado industrial",
    "Origen": "Catálogo DHISA",
    },
    price: 670,
    availability: "in_stock",
    image: "/shop/products/sistema-tekui-fondo-blanco.png",
  },
  {
    id: "p059",
    slug: "tipo-a-derecho-k-42",
    name: "Tipo A derecho K 42",
    brand: "Teki",
    category: "corte-hss",
    sku: "DH-CO-059",
    description:
      "Tipo A derecho K 42 de la línea Teki para aplicaciones industriales de corte HSS / sierra. Producto del catálogo DHISA.",
    specs: {
    "Tipo hoja": "K-42",
    "Origen": "Catálogo DHISA",
    },
    price: 1070,
    availability: "in_stock",
    image: "/shop/products/tipo-a-derecho-k-42.png",
  },
  {
    id: "p060",
    slug: "tipo-a-derecho-k-68",
    name: "Tipo A derecho K 68",
    brand: "Teki",
    category: "corte-hss",
    sku: "DH-CO-060",
    description:
      "Tipo A derecho K 68 de la línea Teki para aplicaciones industriales de corte HSS / sierra. Producto del catálogo DHISA.",
    specs: {
    "Tipo hoja": "K-68",
    "Origen": "Catálogo DHISA",
    },
    price: 920,
    availability: "in_stock",
    image: "/shop/products/tipo-a-derecho-k-68.png",
  },
  {
    id: "p061",
    slug: "tipo-a-izquierdo-k-42",
    name: "Tipo A izquierdo K 42",
    brand: "Teki",
    category: "corte-hss",
    sku: "DH-CO-061",
    description:
      "Tipo A izquierdo K 42 de la línea Teki para aplicaciones industriales de corte HSS / sierra. Producto del catálogo DHISA.",
    specs: {
    "Tipo hoja": "K-42",
    "Origen": "Catálogo DHISA",
    },
    price: 895,
    availability: "in_stock",
    image: "/shop/products/tipo-a-izquierdo-k-42.png",
  },
  {
    id: "p062",
    slug: "tipo-a-izquierdo-k-68",
    name: "Tipo A izquierdo K 68",
    brand: "Teki",
    category: "corte-hss",
    sku: "DH-CO-062",
    description:
      "Tipo A izquierdo K 68 de la línea Teki para aplicaciones industriales de corte HSS / sierra. Producto del catálogo DHISA.",
    specs: {
    "Tipo hoja": "K-68",
    "Origen": "Catálogo DHISA",
    },
    price: 745,
    availability: "in_stock",
    image: "/shop/products/tipo-a-izquierdo-k-68.png",
  },
];
