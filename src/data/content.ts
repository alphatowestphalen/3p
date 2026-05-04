export interface Room {
  id: number;
  name: string;
  price: number;
  capacity: number;
  description: string;
  amenities: string[];
  image: string;
}

export interface Activity {
  id: number;
  name: string;
  description: string;
  image: string;
  details: string[];
}

export interface Attraction {
  id: number;
  name: string;
  description: string;
  image: string;
  category: string;
}

export const rooms: Room[] = [
  {
    id: 1,
    name: 'Chambre Baobab',
    price: 80000,
    capacity: 2,
    description: 'Chambre romantique avec lit double et vue sur le jardin tropical.',
    amenities: ['Lit double', 'Salle de bain privée', 'Wi-Fi', 'Vue jardin'],
    image: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890298780_6cce3a4d.jpg',
  },
  {
    id: 2,
    name: 'Chambre Lémurien',
    price: 120000,
    capacity: 3,
    description: 'Spacieuse chambre familiale avec accès direct à la piscine.',
    amenities: ['Lit double + simple', 'Salle de bain privée', 'Wi-Fi', 'Accès piscine'],
    image: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890299446_5b7db974.jpg',
  },
  {
    id: 3,
    name: 'Suite Andringitra',
    price: 180000,
    capacity: 4,
    description: 'Notre suite premium avec salon privé et terrasse panoramique.',
    amenities: ['2 chambres', 'Salon privé', 'Terrasse', 'Wi-Fi', 'Vue montagne'],
    image: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890361955_87587fca.png',
  },
  {
    id: 4,
    name: 'Bungalow Tsienimparihy',
    price: 100000,
    capacity: 2,
    description: 'Bungalow indépendant en pleine nature, idéal pour la tranquillité.',
    amenities: ['Lit double', 'Salle de bain privée', 'Terrasse', 'Petit-déjeuner inclus'],
    image: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890304541_dde9078b.jpg',
  },
];

export const activities: Activity[] = [
  {
    id: 1,
    name: 'Piscine',
    description: 'Détendez-vous dans notre piscine en plein air entourée de verdure tropicale.',
    image: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890430649_6cf84d2c.png',
    details: [
      'Piscine extérieure de 12m',
      'Transats et parasols disponibles',
      'Ouverte de 7h à 20h',
      'Service bar au bord de la piscine',
    ],
  },
  {
    id: 2,
    name: 'Pêche',
    description: 'Profitez d\'un moment de pêche paisible dans notre étang privé.',
    image: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890481496_e1011df0.png',
    details: [
      'Étang privé bien empoissonné',
      'Matériel de pêche fourni',
      'Conseils d\'un guide local',
      'Possibilité de cuisiner vos prises',
    ],
  },
  {
    id: 3,
    name: 'Pétanque',
    description: 'Partagez de bons moments en famille ou entre amis sur notre terrain de pétanque.',
    image: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890583511_15b79ac8.png',
    details: [
      'Terrain officiel ombragé',
      'Boules de pétanque fournies',
      'Tournois organisés sur demande',
      'Convivialité garantie',
    ],
  },
];

export const attractions: Attraction[] = [
  {
    id: 1,
    name: 'Réserve d\'Anja',
    description: 'Observez les célèbres lémuriens makis dans leur habitat naturel, au pied de falaises granitiques spectaculaires.',
    image: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890602207_d99376e3.jpg',
    category: 'Nature',
  },
  {
    id: 2,
    name: 'Massif de l\'Andringitra',
    description: 'Parc national aux paysages grandioses, idéal pour la randonnée et l\'escalade.',
    image: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890603290_810805cc.jpg',
    category: 'Nature',
  },
  {
    id: 3,
    name: 'Atelier de papier Antaimoro',
    description: 'Découvrez l\'art ancestral de fabrication du papier décoré aux fleurs séchées.',
    image: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890602996_7cee5857.jpg',
    category: 'Artisanat',
  },
  {
    id: 4,
    name: 'Marché aux Zébus',
    description: 'Le plus grand marché aux zébus de Madagascar, un spectacle culturel unique chaque mercredi et jeudi.',
    image: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890603127_c461149f.jpg',
    category: 'Culture',
  },
  {
    id: 5,
    name: 'Vallée de Tsaranoro',
    description: 'Paradis des grimpeurs et amoureux de paysages avec ses parois rocheuses impressionnantes.',
    image: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890654638_905b93b2.png',
    category: 'Nature',
  },
  {
    id: 6,
    name: 'Tissage de la soie sauvage',
    description: 'Visitez les ateliers locaux où la soie sauvage est tissée selon des méthodes traditionnelles.',
    image: 'https://d64gsuwffb70l.cloudfront.net/69f873408fd45a6c5a6186ff_1777890605845_d5192f8b.jpg',
    category: 'Artisanat',
  },
];
