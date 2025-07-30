export type KitchenProject = {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
  clientGoal: string;
  aiHint: string;
};

export const kitchenProjects: KitchenProject[] = [
  {
    id: 'proiect-1',
    title: 'Bucătărie Modernă "Stejar Auriu"',
    description: 'Un spațiu luminos și funcțional, perfect pentru o familie tânără.',
    image: 'https://placehold.co/1200x800.png',
    aiHint: 'modern kitchen',
    features: ['Fronturi MDF', 'Blat termorezistent', 'Iluminare LED'],
    clientGoal: 'Clientul și-a dorit o bucătărie deschisă, modernă și primitoare, care să maximizeze spațiul de depozitare.',
  },
  {
    id: 'proiect-2',
    title: 'Eleganță Clasică în Suceava',
    description: 'Design atemporal cu accente de lux, pentru o atmosferă rafinată.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'classic kitchen',
    features: ['Uși frezate', 'Mânere de cupru', 'Insulă centrală'],
    clientGoal: 'Crearea unui spațiu elegant și practic, potrivit pentru gătit și socializare.',
  },
  {
    id: 'proiect-3',
    title: 'Minimalism Urban în Neamț',
    description: 'Linii curate și culori neutre pentru un aspect contemporan și aerisit.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'minimalist kitchen',
    features: ['Sistem fără mânere', 'Electrocasnice încorporate', 'Blat de quartz'],
    clientGoal: 'O bucătărie minimalistă, ușor de întreținut, cu un design inteligent și eficient.',
  },
  {
    id: 'proiect-4',
    title: 'Farmec Rustic-Industrial',
    description: 'Combinația perfectă între lemn masiv și elemente metalice.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'rustic kitchen',
    features: ['Texturi naturale', 'Rafturi deschise', 'Contrast puternic'],
    clientGoal: 'Obținerea unei bucătării cu personalitate, care să îmbine căldura lemnului cu robustețea stilului industrial.',
  },
];

export type Furniture = {
  id: string;
  name: string;
  shortDescription: string;
  category: 'Living' | 'Dining' | 'Dormitor';
  price: number;
  image: string;
  aiHint: string;
  details: {
    dimensions: string;
    materials: string[];
    care: string;
    style: 'Modern' | 'Clasic' | 'Minimalist' | 'Industrial';
    color: 'Alb' | 'Negru' | 'Gri' | 'Stejar' | 'Verde';
  };
};

export const furnitureItems: Furniture[] = [
  {
    id: 'sofa-1',
    name: 'Canapea "Nordic Comfort"',
    shortDescription: 'O canapea spațioasă și confortabilă, cu un design scandinav modern.',
    category: 'Living',
    price: 3200,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'modern sofa',
    details: {
      dimensions: '220cm x 90cm x 85cm',
      materials: ['Cadru din lemn de pin sustenabil', 'Tapițerie din poliester reciclat', 'Picioare metalice'],
      care: 'Curățare cu o cârpă umedă. Huse detașabile și lavabile.',
      style: 'Modern',
      color: 'Gri',
    },
  },
  {
    id: 'table-1',
    name: 'Masă "Rustica"',
    shortDescription: 'Masă de dining robustă, din lemn masiv, ideală pentru mese în familie.',
    category: 'Dining',
    price: 2500,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'dining table',
    details: {
      dimensions: '180cm x 90cm x 75cm',
      materials: ['Blat din stejar masiv', 'Finisaj cu uleiuri ecologice', 'Picioare metalice industriale'],
      care: 'Ștergeți cu o cârpă moale. Evitați expunerea la soare direct.',
      style: 'Industrial',
      color: 'Stejar',
    },
  },
  {
    id: 'bed-1',
    name: 'Pat "Vis de Noapte"',
    shortDescription: 'Un pat elegant cu tăblie tapițată, pentru un dormitor odihnitor.',
    category: 'Dormitor',
    price: 2800,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'bedroom bed',
    details: {
      dimensions: '160cm x 200cm',
      materials: ['Cadru PAL', 'Tăblie din catifea', 'Materiale sustenabile'],
      care: 'Aspirați tăblia periodic. Curățați petele local.',
      style: 'Clasic',
      color: 'Verde',
    },
  },
  {
    id: 'chair-1',
    name: 'Scaun "Minimalist"',
    shortDescription: 'Design simplu și elegant, perfect pentru orice interior modern.',
    category: 'Dining',
    price: 450,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'modern chair',
    details: {
      dimensions: '45cm x 50cm x 80cm',
      materials: ['Șezut din polipropilenă', 'Picioare din lemn de fag', 'Finisaj non-toxic'],
      care: 'Se curăță ușor cu o lavetă umedă.',
      style: 'Minimalist',
      color: 'Alb',
    },
  },
];
