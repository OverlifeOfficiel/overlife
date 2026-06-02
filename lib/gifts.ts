// Catalogue de cadeaux disponibles
export const GIFTS = [
  { id: 'rose',      emoji: '🌹', label: 'Rose',      cost: 10  },
  { id: 'coeur',     emoji: '❤️', label: 'Cœur',      cost: 50  },
  { id: 'etoile',    emoji: '⭐', label: 'Étoile',    cost: 100 },
  { id: 'feu',       emoji: '🔥', label: 'Feu',       cost: 200 },
  { id: 'diamant',   emoji: '💎', label: 'Diamant',   cost: 500 },
  { id: 'couronne',  emoji: '👑', label: 'Couronne',  cost: 1000},
  { id: 'rocket',    emoji: '🚀', label: 'Fusée',     cost: 2000},
  { id: 'univers',   emoji: '🌌', label: 'Univers',   cost: 5000},
]

export function getGift(id: string) {
  return GIFTS.find((g) => g.id === id)
}
