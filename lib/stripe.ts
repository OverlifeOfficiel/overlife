import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
})

// Packs de jetons disponibles
export const TOKEN_PACKS = [
  { id: 'pack_100',  tokens: 100,  euros: 1,   label: '100 jetons',  popular: false },
  { id: 'pack_500',  tokens: 500,  euros: 5,   label: '500 jetons',  popular: false },
  { id: 'pack_1000', tokens: 1000, euros: 10,  label: '1 000 jetons', popular: true  },
  { id: 'pack_5000', tokens: 5500, euros: 50,  label: '5 500 jetons', popular: false }, // bonus 10%
  { id: 'pack_10000',tokens: 12000,euros: 100, label: '12 000 jetons',popular: false }, // bonus 20%
]

// Conversion : N jetons = combien d'euros pour le créateur
// Taux configuré dans .env (ex: 0.5 = 50%)
export function tokensToEuros(tokens: number): number {
  const rate = parseFloat(process.env.CREATOR_PAYOUT_RATE || '0.5')
  // 100 jetons = 1 euro de base → on applique le taux créateur
  return parseFloat(((tokens / 100) * rate).toFixed(2))
}

export function eurosToTokens(euros: number): number {
  const perEuro = parseInt(process.env.TOKENS_PER_EURO || '100')
  return euros * perEuro
}
