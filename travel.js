// ============================================================================
// Travel timeline. Newest trip first.
//
// To add a trip: copy one block below, change the text, and put your photos in
// the folder  images/travel/  (JPG; about 1080 px wide is plenty).
// Then list the file names under "photos". "caption" is optional.
//
// Photos below are from instagram.com/mayank_nautiyal_live. Dates are the
// month of the trip.
// ============================================================================

const TRIPS = [
  {
    date: "July 2026",
    place: "Tokyo",
    country: "Japan",
    story: "Temples, shrines and city lights.",
    photos: [
      { file: "tokyo-1.jpg", caption: "Tokyo Tower" },
      { file: "tokyo-2.jpg", caption: "Five-storey pagoda" },
      { file: "tokyo-3.jpg", caption: "Lanterns" },
      { file: "tokyo-4.jpg", caption: "Koi pond" },
    ],
  },
  {
    date: "July 2026",
    place: "Seoul",
    country: "South Korea",
    story: "Presented REPVLM at ICML 2026 at COEX, then spent a few days exploring the city.",
    photos: [
      { file: "seoul-1.jpg", caption: "Starfield Library, COEX" },
      { file: "seoul-2.jpg", caption: "Gyeongbokgung Palace" },
      { file: "seoul-3.jpg", caption: "Seoul from above" },
      { file: "seoul-4.jpg", caption: "Gyeongbokgung Palace" },
    ],
  },
  {
    date: "May 2026",
    place: "Tangier & Chefchaouen",
    country: "Morocco",
    story: "Presented ConDiSim at AISTATS 2026 in Tangier, then explored the blue city of Chefchaouen and the Atlantic coast.",
    photos: [
      { file: "morocco-1.jpg", caption: "Chefchaouen" },
      { file: "morocco-2.jpg", caption: "Chefchaouen" },
      { file: "morocco-3.jpg", caption: "Coast near Tangier" },
      { file: "morocco-4.jpg", caption: "Pottery market" },
    ],
  },
  {
    date: "March 2026",
    place: "Budapest",
    country: "Hungary",
    story: "The Danube, the Parliament at night and the castle district.",
    photos: [
      { file: "budapest-1.jpg", caption: "Hungarian Parliament at night" },
      { file: "budapest-2.jpg", caption: "Chain Bridge" },
      { file: "budapest-3.jpg", caption: "Fisherman's Bastion" },
      { file: "budapest-4.jpg", caption: "Vajdahunyad Castle" },
    ],
  },
  {
    date: "February 2026",
    place: "Ice Hotel, Jukkasjärvi",
    country: "Sweden",
    story: "A night above the Arctic Circle near Kiruna, in rooms carved from ice.",
    photos: [
      { file: "kiruna-1.jpg", caption: "Ice Hotel" },
      { file: "kiruna-2.jpg", caption: "Ice Hotel" },
      { file: "kiruna-3.jpg", caption: "Ice Hotel art suite" },
      { file: "kiruna-4.jpg", caption: "Ice Hotel" },
    ],
  },

  // ---------------- 2025 ----------------
  {
    date: "December 2025",
    place: "Montserrat",
    country: "Spain",
    story: "The mountain monastery of Montserrat, above the clouds near Barcelona.",
    photos: [
      { file: "montserrat-1.jpg", caption: "Montserrat above the clouds" },
      { file: "montserrat-2.jpg", caption: "Montserrat" },
      { file: "montserrat-3.jpg", caption: "Montserrat" },
      { file: "montserrat-4.jpg", caption: "Montserrat monastery" },
    ],
  },
  {
    date: "August 2025",
    place: "Lauterbrunnen & Lucerne",
    country: "Switzerland",
    story: "Alpine valleys, waterfalls, lakes and the railway up Mount Pilatus.",
    photos: [
      { file: "swiss-1.jpg", caption: "Lauterbrunnen valley" },
      { file: "swiss-2.jpg", caption: "Staubbach Falls" },
      { file: "swiss-3.jpg", caption: "Lake" },
      { file: "swiss-4.jpg", caption: "Pilatus railway" },
    ],
  },
  {
    date: "July 2025",
    place: "Poznań, Warsaw & Kraków",
    country: "Poland",
    story: "Old market squares and summer evenings across three Polish cities.",
    photos: [
      { file: "poland-1.jpg", caption: "Old Market Square, Poznań" },
      { file: "poland-2.jpg", caption: "Old town street" },
      { file: "poland-3.jpg", caption: "Palace of Culture and Science, Warsaw" },
      { file: "poland-4.jpg", caption: "Kraków" },
    ],
  },
  {
    date: "June 2025",
    place: "Rome",
    country: "Italy",
    story: "Presented our variational autoencoder paper as an oral at IJCNN 2025.",
    photos: [
      { file: "rome-1.jpg", caption: "Colosseum" },
      { file: "rome-2.jpg", caption: "Pantheon" },
      { file: "rome-3.jpg", caption: "St Peter's Basilica at night" },
      { file: "rome-4.jpg", caption: "Castel Sant'Angelo at dusk" },
    ],
  },
  {
    date: "June 2025",
    place: "Trondheim",
    country: "Norway",
    story: "Nordic Probabilistic AI School (ProbAI) at NTNU, with long summer evenings by the fjord.",
    photos: [
      { file: "trondheim-1.jpg", caption: "Bakklandet wharves" },
      { file: "trondheim-2.jpg", caption: "Trondheim" },
      { file: "trondheim-3.jpg", caption: "Nidaros Cathedral" },
      { file: "trondheim-4.jpg", caption: "Midnight sun over the fjord" },
    ],
  },
  {
    date: "April 2025",
    place: "Pisa & Genoa",
    country: "Italy",
    story: "The Leaning Tower and Piazza dei Miracoli in Pisa, and the port city of Genoa.",
    photos: [
      { file: "pisa-1.jpg", caption: "Leaning Tower of Pisa" },
      { file: "pisa-2.jpg", caption: "Pisa Cathedral" },
      { file: "pisa-3.jpg", caption: "Arno river, Pisa" },
      { file: "pisa-4.jpg", caption: "Pisa Baptistery" },
    ],
  },
  {
    date: "April 2025",
    place: "Nice, Cannes & Monaco",
    country: "French Riviera",
    story: "The Côte d'Azur, from the promenade in Nice to Casino Square in Monte Carlo.",
    photos: [
      { file: "riviera-1.jpg", caption: "Nice" },
      { file: "riviera-2.jpg", caption: "Port of Nice" },
      { file: "riviera-3.jpg", caption: "Casino Square, Monte Carlo" },
      { file: "riviera-4.jpg", caption: "Monte Carlo" },
    ],
  },

  // ---------------- 2024 ----------------
  {
    date: "December 2024",
    place: "Stockholm",
    country: "Sweden",
    story: "Nobel Week Lights, with light art projected across the city.",
    photos: [
      { file: "nobel-1.jpg", caption: "Stockholm City Hall during Nobel Week Lights" },
    ],
  },
  {
    date: "August 2024",
    place: "Bergen",
    country: "Norway",
    story: "Fjords, waterfalls and the old wharf of Bryggen.",
    photos: [
      { file: "bergen-1.jpg", caption: "Fjord village" },
      { file: "bergen-2.jpg", caption: "Bryggen" },
      { file: "bergen-3.jpg", caption: "Waterfall" },
      { file: "bergen-4.jpg", caption: "Fjord" },
    ],
  },
  {
    date: "April 2024",
    place: "Barcelona",
    country: "Spain",
    story: "Gaudí, Gothic churches and the beach.",
    photos: [
      { file: "barcelona-1.jpg", caption: "Sagrada Família" },
      { file: "barcelona-2.jpg", caption: "Barcelona" },
      { file: "barcelona-3.jpg", caption: "Barcelona" },
      { file: "barcelona-4.jpg", caption: "Beach" },
    ],
  },
  {
    date: "April 2024",
    place: "Amsterdam",
    country: "Netherlands",
    story: "Tulip season in the flower gardens.",
    photos: [
      { file: "amsterdam-1.jpg", caption: "Tulip garden" },
      { file: "amsterdam-2.jpg", caption: "Tulips" },
      { file: "amsterdam-3.jpg", caption: "Hyacinths and tulips" },
      { file: "amsterdam-4.jpg", caption: "Windmill" },
    ],
  },
  {
    date: "March 2024",
    place: "Bruges",
    country: "Belgium",
    story: "Canals and the medieval old town.",
    photos: [
      { file: "bruges-1.jpg", caption: "Canal" },
      { file: "bruges-2.jpg", caption: "Canal" },
      { file: "bruges-3.jpg", caption: "Canal" },
      { file: "bruges-4.jpg", caption: "Belfry of Bruges" },
    ],
  },
  {
    date: "March 2024",
    place: "Helsinki",
    country: "Finland",
    story: "Cathedrals, the harbour and the SkyWheel.",
    photos: [
      { file: "helsinki-1.jpg", caption: "Uspenski Cathedral" },
      { file: "helsinki-2.jpg", caption: "SkyWheel" },
      { file: "helsinki-3.jpg", caption: "Tall ship in the harbour" },
      { file: "helsinki-4.jpg", caption: "Helsinki Central Station" },
    ],
  },
  // ---------------- 2023 ----------------
  {
    date: "December 2023",
    place: "Örebro",
    country: "Sweden",
    story: "The Magic Forest, a winter light park in Örebro's Stadsparken.",
    photos: [
      { file: "orebro-1.jpg", caption: "The Magic Forest" },
      { file: "orebro-2.jpg", caption: "Light trail" },
      { file: "orebro-3.jpg", caption: "Light trail" },
      { file: "orebro-4.jpg", caption: "Light star" },
    ],
  },
  {
    date: "August 2023",
    place: "Oslo",
    country: "Norway",
    story: "A summer trip along Karl Johans gate, from the Royal Palace to the city centre.",
    photos: [
      { file: "oslo-1.jpg", caption: "National Theatre" },
      { file: "oslo-2.jpg", caption: "Karl Johan statue, Royal Palace" },
      { file: "oslo-3.jpg", caption: "University of Oslo" },
      { file: "oslo-4.jpg", caption: "Fountain" },
    ],
  },
  {
    date: "Summer 2023",
    place: "Uppsala",
    country: "Sweden",
    story: "Home base: summer along the Fyris river.",
    photos: [
      { file: "uppsala-1.jpg", caption: "Uppsala Cathedral and the Fyris river" },
      { file: "uppsala-2.jpg", caption: "Fyris river" },
      { file: "uppsala-3.jpg", caption: "Fyris river" },
      { file: "uppsala-4.jpg", caption: "Uppsala" },
    ],
  },
  {
    date: "July 2023",
    place: "Stockholm archipelago",
    country: "Sweden",
    story: "Sailing through the Stockholm archipelago, and an afternoon in Gamla stan.",
    photos: [
      { file: "archipelago-1.jpg", caption: "Stockholm archipelago" },
      { file: "archipelago-2.jpg", caption: "Stortorget, Gamla stan" },
      { file: "archipelago-3.jpg", caption: "Nobel Prize Museum, Stortorget" },
      { file: "archipelago-4.jpg", caption: "Archipelago island" },
    ],
  },
  {
    date: "June 2023",
    place: "Madrid",
    country: "Spain",
    story: "Machine Learning and Advanced Statistics Summer School at Universidad Politécnica de Madrid, with evenings in the city.",
    photos: [
      { file: "madrid-1.jpg", caption: "Palacio de Cibeles" },
      { file: "madrid-2.jpg", caption: "Arco de la Victoria" },
      { file: "madrid-3.jpg", caption: "Metropolis Building, Gran Vía" },
      { file: "madrid-4.jpg", caption: "Plaza Mayor" },
    ],
  },
  {
    date: "February 2023",
    place: "Vasa Museum, Stockholm",
    country: "Sweden",
    story: "The 17th-century warship Vasa, raised almost intact from Stockholm harbour.",
    photos: [
      { file: "vasa-1.jpg", caption: "Vasa" },
      { file: "vasa-2.jpg", caption: "Vasa, up close" },
      { file: "vasa-3.jpg", caption: "Vasa Museum" },
      { file: "vasa-4.jpg", caption: "Stockholm" },
    ],
  },
];
