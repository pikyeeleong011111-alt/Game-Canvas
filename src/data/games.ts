export interface Game {
  id: number;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  genre: 'Puzzle' | 'Action' | 'Strategy' | 'Adventure' | 'Slots';
  platform: 'Mobile' | 'Desktop' | 'Cross-platform';
}

export const games: Game[] = [
  {
    id: 1,
    title: 'MEGAH5 Cosmic Collapse',
    slug: 'cosmic-collapse',
    description: 'A mind-bending puzzle game where you manipulate gravity to guide a star through cosmic mazes.',
    thumbnail: 'https://placehold.co/600x400.png',
    genre: 'Puzzle',
    platform: 'Mobile',
  },
  {
    id: 2,
    title: 'MEGAH5 Cyber Runner',
    slug: 'cyber-runner',
    description: 'MEGAH5 Cyber Runner is a fast-paced action game set in a neon cyber world, where you dash, jump, and survive futuristic challenges.',
    thumbnail: 'https://placehold.co/600x400.png',
    genre: 'Action',
    platform: 'Desktop',
  },
  {
    id: 3,
    title: 'MEGAH5 Kingdoms of Ether',
    slug: 'kingdoms-of-ether',
    description: 'Enter MEGAH5 Kingdoms of Ether – a magical world of strategy, alliances, and epic battles powered by the essence of ether.',
    thumbnail: 'https://placehold.co/600x400.png',
    genre: 'Strategy',
    platform: 'Cross-platform',
  },
  {
    id: 4,
    title: 'The Lost Compass',
    slug: 'the-lost-compass',
    description: 'Embark on a grand adventure to find a mythical artifact, solving ancient riddles along the way.',
    thumbnail: 'https://placehold.co/600x400.png',
    genre: 'Adventure',
    platform: 'Desktop',
  },
  {
    id: 5,
    title: 'HexaGrid',
    slug: 'hexagrid',
    description: 'A challenging puzzle game that requires you to connect hexagonal nodes to create complex patterns.',
    thumbnail: 'https://placehold.co/600x400.png',
    genre: 'Puzzle',
    platform: 'Mobile',
  },
  {
    id: 6,
    title: 'Void Strike',
    slug: 'void-strike',
    description: 'A fast-paced arena shooter where you battle other players in zero-gravity environments.',
    thumbnail: 'https://placehold.co/600x400.png',
    genre: 'Action',
    platform: 'Cross-platform',
  },
   {
    id: 7,
    title: 'Galactic Empires',
    slug: 'galactic-empires',
    description: 'Forge a star-spanning dominion in a vast galaxy, engaging in diplomacy, trade, and warfare.',
    thumbnail: 'https://placehold.co/600x400.png',
    genre: 'Strategy',
    platform: 'Desktop',
  },
  {
    id: 8,
    title: 'Chronicles of Lyra',
    slug: 'chronicles-of-lyra',
    description: 'Uncover the secrets of a forgotten world in this story-rich adventure with captivating characters.',
    thumbnail: 'https://placehold.co/600x400.png',
    genre: 'Adventure',
    platform: 'Mobile',
  },
  {
    id: 9,
    title: 'Block Breaker Deluxe',
    slug: 'block-breaker-deluxe',
    description: 'A modern take on a classic brick-breaking game with stunning visuals and power-ups.',
    thumbnail: 'https://placehold.co/600x400.png',
    genre: 'Action',
    platform: 'Mobile',
  },
];

export const newGames: Omit<Game, 'description' | 'platform' | 'genre'>[] = [
  {
    id: 10,
    title: 'Beast of Wealth',
    slug: 'beast-of-wealth',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 11,
    title: 'Boxing Showdown',
    slug: 'boxing-showdown',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 12,
    title: 'Cleopatra',
    slug: 'cleopatra',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 13,
    title: 'Dolphin Reef',
    slug: 'dolphin-reef',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 14,
    title: 'Dragon Strike',
    slug: 'dragon-strike',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 15,
    title: 'Boy King\'s Treasure',
    slug: 'boy-kings-treasure',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 16,
    title: 'Great Blue',
    slug: 'great-blue',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 17,
    title: 'Wealthy Snake',
    slug: 'wealthy-snake',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 18,
    title: 'Panther Moon',
    slug: 'panther-moon',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 19,
    title: 'Iceland',
    slug: 'iceland',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 20,
    title: '5 Dragons',
    slug: '5-dragons',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 21,
    title: 'Aladdin Wishes',
    slug: 'aladdin-wishes',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 22,
    title: 'A Night Out',
    slug: 'a-night-out',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 23,
    title: 'Samurai',
    slug: 'samurai',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 24,
    title: 'Battle World',
    slug: 'battle-world',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 25,
    title: 'Halloween Fortune',
    slug: 'halloween-fortune',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 26,
    title: 'Three Kingdoms',
    slug: 'three-kingdoms',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 27,
    title: 'Shining Stars',
    slug: 'shining-stars',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 28,
    title: 'Robin Hood',
    slug: 'robin-hood',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 29,
    title: 'Gifts from Santa',
    slug: 'gifts-from-santa',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 30,
    title: 'Golden Tour',
    slug: 'golden-tour',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 31,
    title: 'Highway Kings',
    slug: 'highway-kings',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 32,
    title: 'Zombie Carnival',
    slug: 'zombie-carnival',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 33,
    title: 'Sea World',
    slug: 'sea-world',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 34,
    title: 'Green Light',
    slug: 'green-light',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 35,
    title: 'Chinese New Year',
    slug: 'chinese-new-year',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 36,
    title: 'Wolf Run',
    slug: 'wolf-run',
    thumbnail: 'https://placehold.co/200x200.png',
  },
  {
    id: 37,
    title: 'Legend of the White Snake Lady',
    slug: 'legend-of-the-white-snake-lady',
    thumbnail: 'https://placehold.co/200x200.png',
  },
]
