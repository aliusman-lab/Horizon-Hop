// Fallback dataset for the Tourist Attractions section.
// There is no single free + reliable global attractions API, so this file
// backstops the Wikipedia GeoSearch lookup used in attractionService.js.
// Keyed by a lowercase city name for a simple, dependency-free lookup.
const fallbackAttractions = {
  paris: [
    { name: 'Eiffel Tower', description: 'Iconic 19th-century iron lattice tower overlooking the Champ de Mars.', image: 'https://images.unsplash.com/photo-1543349689-9a4d426bee8e?w=800&q=80' },
    { name: 'Louvre Museum', description: 'The world\u2019s largest art museum, home to the Mona Lisa.', image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80' },
    { name: 'Notre-Dame Cathedral', description: 'Gothic masterpiece on the Île de la Cité, still being restored.', image: 'https://images.unsplash.com/photo-1478391679764-b2d8b3cd1e94?w=800&q=80' },
    { name: 'Montmartre', description: 'Hilltop artists\u2019 quarter crowned by the Sacré-Cœur basilica.', image: 'https://images.unsplash.com/photo-1550340499-a6c60fc8287c?w=800&q=80' },
  ],
  dubai: [
    { name: 'Burj Khalifa', description: 'The tallest building in the world, with an observation deck above the clouds.', image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80' },
    { name: 'Dubai Mall', description: 'Sprawling mega-mall next to the Burj Khalifa fountains.', image: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=800&q=80' },
    { name: 'Palm Jumeirah', description: 'Man-made palm-shaped island lined with resorts.', image: 'https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?w=800&q=80' },
    { name: 'Dubai Desert Safari', description: 'Dune bashing, camel rides, and stargazing in the Arabian desert.', image: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=800&q=80' },
  ],
  tokyo: [
    { name: 'Senso-ji Temple', description: 'Tokyo\u2019s oldest temple, in the historic Asakusa district.', image: 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=800&q=80' },
    { name: 'Shibuya Crossing', description: 'The world\u2019s busiest pedestrian scramble crossing.', image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800&q=80' },
    { name: 'Tokyo Tower', description: 'A red-and-white communications tower inspired by the Eiffel Tower.', image: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=800&q=80' },
    { name: 'Meiji Shrine', description: 'A forested Shinto shrine dedicated to Emperor Meiji.', image: 'https://images.unsplash.com/photo-1583400755318-d5e6d2c8e2a1?w=800&q=80' },
  ],
  hunza: [
    { name: 'Baltit Fort', description: '700-year-old fort overlooking the Hunza Valley.', image: 'https://images.unsplash.com/photo-1626621331169-5f34be280e85?w=800&q=80' },
    { name: 'Attabad Lake', description: 'Turquoise lake formed by a 2010 landslide dam.', image: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800&q=80' },
    { name: 'Eagle\u2019s Nest Viewpoint', description: 'Sunrise views over Rakaposhi and the surrounding peaks.', image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&q=80' },
    { name: 'Passu Cones', description: 'Jagged glacial peaks nicknamed the \u201cCathedral Ridge.\u201d', image: 'https://images.unsplash.com/photo-1601579112434-4a93925cb218?w=800&q=80' },
  ],
  skardu: [
    { name: 'Shangrila Resort', description: 'Lakeside resort known as \u201cHeaven on Earth.\u201d', image: 'https://images.unsplash.com/photo-1602940659805-770d1b3b9911?w=800&q=80' },
    { name: 'Skardu Fort', description: 'Ruined 8th-century fort perched above the Indus River.', image: 'https://images.unsplash.com/photo-1609766418204-3f2ec2517cc1?w=800&q=80' },
    { name: 'Deosai National Park', description: 'One of the highest plateaus in the world, alive with wildflowers.', image: 'https://images.unsplash.com/photo-1600100397608-f253c0aad633?w=800&q=80' },
    { name: 'Upper Kachura Lake', description: 'Still, forest-ringed lake a short drive from Skardu city.', image: 'https://images.unsplash.com/photo-1580746738099-77c1a4a3f0f1?w=800&q=80' },
  ],
  london: [
    { name: 'Big Ben & Houses of Parliament', description: 'The Elizabeth Tower and the seat of the UK Parliament.', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80' },
    { name: 'Tower of London', description: 'Historic castle on the Thames, home to the Crown Jewels.', image: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?w=800&q=80' },
    { name: 'British Museum', description: 'Free museum housing millennia of world history.', image: 'https://images.unsplash.com/photo-1574872262490-0f2fdaba99e8?w=800&q=80' },
    { name: 'London Eye', description: 'Giant Ferris wheel with sweeping views along the Thames.', image: 'https://images.unsplash.com/photo-1520986606214-8b456906c813?w=800&q=80' },
  ],
}

/** Generic placeholder used for any destination we have no curated data for. */
export const genericFallback = (cityName) => [
  { name: `${cityName} Old Town`, description: 'The historic heart of the city, best explored on foot.', image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80' },
  { name: 'Local Market', description: 'A lively market showcasing regional food and crafts.', image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80' },
  { name: 'Central Viewpoint', description: 'A popular spot for panoramic views of the city.', image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&q=80' },
]

export default fallbackAttractions
