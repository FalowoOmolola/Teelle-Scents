export const fragrances = [
  { slug: 'amber-grace', name: 'Amber Grace', type: 'Eau de Parfum · 50 ml', price: 38000, tone: 'amber', image: '/images/amber.png', notes: 'Amber · Vanilla · Cedar', description: 'A warm, luminous fragrance that settles softly into the skin. Amber and vanilla meet the quiet depth of cedar for an intimate scent made for slow evenings and lasting impressions.', family: 'Warm · Woody' },
  { slug: 'noir-essence', name: 'Noir Essence', type: 'Eau de Parfum · 50 ml', price: 42000, tone: 'noir', image: '/images/noir-bottle.jpg', notes: 'Oud · Saffron · Musk', description: 'Rich oud and golden saffron open into a smooth, velvety musk. Deep without being heavy, Noir Essence leaves a confident trail long after you leave the room.', family: 'Woody · Spiced' },
  { slug: 'rose-delicat', name: 'Rose Délicat', type: 'Eau de Parfum · 50 ml', price: 36000, tone: 'rose', image: '/images/rose-bottle.jpg', notes: 'Rose · Peony · White musk', description: 'Fresh petals, soft peony, and clean white musk come together in a graceful floral that feels bright, personal, and effortlessly elegant.', family: 'Floral · Soft' },
  { slug: 'ocean-reverie', name: 'Ocean Reverie', type: 'Eau de Parfum · 50 ml', price: 39000, tone: 'ocean', image: '/images/purple-bottle.jpg', notes: 'Bergamot · Neroli · Driftwood', description: 'A fresh breath of bergamot and neroli warmed by sunlit driftwood. Ocean Reverie captures the calm of a shoreline just before the day begins.', family: 'Fresh · Citrus' },
]

export const formatPrice = (price) => `₦${price.toLocaleString('en-NG')}`
