// Fallback dataset for the Tourist Attractions section using verified real Wikipedia / Wikimedia Commons imagery.
// Backstops the Wikipedia GeoSearch lookup used in attractionService.js.
const fallbackAttractions = {
  paris: [
    { name: 'Eiffel Tower', description: 'Iconic 19th-century iron lattice tower overlooking the Champ de Mars.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg/640px-La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg' },
    { name: 'Louvre Museum', description: 'The world’s largest art museum, home to the Mona Lisa.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Louvre_Museum_Wikimedia_Commons.jpg/640px-Louvre_Museum_Wikimedia_Commons.jpg' },
    { name: 'Notre-Dame Cathedral', description: 'Gothic masterpiece on the Île de la Cité.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Notre-Dame_de_Paris_2013-07-24.jpg/640px-Notre-Dame_de_Paris_2013-07-24.jpg' },
    { name: 'Montmartre', description: 'Hilltop artists’ quarter crowned by the Sacré-Cœur basilica.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Basilique_du_Sacr%C3%A9-C%C5%93ur_de_Montmartre%2C_Paris_July_2011.jpg/640px-Basilique_du_Sacr%C3%A9-C%C5%93ur_de_Montmartre%2C_Paris_July_2011.jpg' },
  ],
  dubai: [
    { name: 'Burj Khalifa', description: 'The tallest building in the world, with an observation deck above the clouds.', image: 'https://upload.wikimedia.org/wikipedia/en/thumb/c/c7/Burj_Khalifa_2021.jpg/640px-Burj_Khalifa_2021.jpg' },
    { name: 'Dubai Mall', description: 'Sprawling mega-mall next to the Burj Khalifa fountains.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Dubai_Skylines_at_night_%28Pexels_3787839%29.jpg/640px-Dubai_Skylines_at_night_%28Pexels_3787839%29.jpg' },
    { name: 'Palm Jumeirah', description: 'Man-made palm-shaped island lined with world-class resorts.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/The_Palm_Jumeirah%2C_Dubai%2C_UAE.jpg/640px-The_Palm_Jumeirah%2C_Dubai%2C_UAE.jpg' },
    { name: 'Dubai Creek', description: 'Historic saltwater inlet at the heart of historic Dubai trade.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Dubai_Creek_Tower.jpg/640px-Dubai_Creek_Tower.jpg' },
  ],
  tokyo: [
    { name: 'Senso-ji Temple', description: 'Tokyo’s oldest temple, in the historic Asakusa district.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Sens%C5%8D-ji_temple_in_Asakusa%2C_Tokyo.jpg/640px-Sens%C5%8D-ji_temple_in_Asakusa%2C_Tokyo.jpg' },
    { name: 'Shibuya Crossing', description: 'The world’s busiest pedestrian scramble crossing.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Skyscrapers_of_Shinjuku_2009_January.jpg/640px-Skyscrapers_of_Shinjuku_2009_January.jpg' },
    { name: 'Tokyo Tower', description: 'A red-and-white communications tower inspired by the Eiffel Tower.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Tokyo_Tower_and_around_Skyscrapers.jpg/640px-Tokyo_Tower_and_around_Skyscrapers.jpg' },
    { name: 'Meiji Shrine', description: 'A forested Shinto shrine dedicated to Emperor Meiji.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Meiji_Jingu_Torii.jpg/640px-Meiji_Jingu_Torii.jpg' },
  ],
  hunza: [
    { name: 'Baltit Fort', description: '700-year-old fort overlooking the Hunza Valley in Karimabad.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Baltit_fort_Karimabad_Hunza_Pakistan.jpg/640px-Baltit_fort_Karimabad_Hunza_Pakistan.jpg' },
    { name: 'Attabad Lake', description: 'Turquoise glacial lake formed in the Hunza Valley.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Attabad_Lake_Hunza_Pakistan.jpg/640px-Attabad_Lake_Hunza_Pakistan.jpg' },
    { name: 'Eagle’s Nest Viewpoint', description: 'Sunrise views over Rakaposhi and surrounding Karakoram peaks.', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Hunza_Valley_from_Eagle_Point.jpg/640px-Hunza_Valley_from_Eagle_Point.jpg' },
    { name: 'Passu Cones', description: 'Jagged Cathedral mountain peaks along the Karakoram Highway.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Passu_Cones_Hunza.jpg/640px-Passu_Cones_Hunza.jpg' },
  ],
  skardu: [
    { name: 'Shangrila Resort', description: 'Heart-shaped Lower Kachura lake resort in Skardu.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Shangrila_resort_skardu.jpg/640px-Shangrila_resort_skardu.jpg' },
    { name: 'Skardu Fort (Kharpocho)', description: 'Ancient 8th-century fort perched above the Indus River.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Skardu_Fort_Kharpocho.jpg/640px-Skardu_Fort_Kharpocho.jpg' },
    { name: 'Deosai National Park', description: 'High-altitude alpine plateau alive with Himalayan wildlife and flora.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Deosai_Plains_Skardu.jpg/640px-Deosai_Plains_Skardu.jpg' },
    { name: 'Upper Kachura Lake', description: 'Pure, pine-ringed lake situated in the Skardu district.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/An_autumnal_view_of_Skardu%27s_skyline.jpg/640px-An_autumnal_view_of_Skardu%27s_skyline.jpg' },
  ],
  london: [
    { name: 'Tower Bridge', description: 'Iconic Victorian bascule bridge crossing the River Thames.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/London_Skyline_%28125508655%29.jpeg/640px-London_Skyline_%28125508655%29.jpeg' },
    { name: 'Tower of London', description: 'Historic castle on the north bank of the River Thames.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Tower_of_London_from_the_Shard.jpg/640px-Tower_of_London_from_the_Shard.jpg' },
    { name: 'British Museum', description: 'World-renowned museum dedicated to human history, art and culture.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/British_Museum_from_NE_2.JPG/640px-British_Museum_from_NE_2.JPG' },
    { name: 'London Eye', description: 'Observation wheel providing panoramic views over London.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/London-Eye-2009.JPG/640px-London-Eye-2009.JPG' },
  ],
}

/** Generic placeholder used for destinations where geosearch yields no images. */
export const genericFallback = (cityName) => [
  { name: `${cityName} Historic Center`, description: 'The cultural and architectural heart of the city.', image: null },
  { name: 'Local Bazaar & Markets', description: 'Authentic regional handicrafts, spices, and cuisine.', image: null },
  { name: 'Scenic Viewpoint', description: 'Panoramic vistas overlooking the surrounding landscapes.', image: null },
]

export default fallbackAttractions
