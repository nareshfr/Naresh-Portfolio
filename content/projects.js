// Order here sets the project index and featured project order.
export const projects = [
  {
    title: "Afterlight",
    category: "Interactive game",
    summary: "I built a flight game where every keystroke keeps an air taxi above the city.",
    source: "https://github.com/nareshfr/afterlight",
    poster: "assets/afterlight.webp",
    featured: true,
    preview: "assets/flight.webm",
    slug: "afterlight",
    tools: "Three.js, JavaScript, WebGL",
    chapters: [
      {
        title: "Flying by touch",
        text: "In Afterlight, the second experience in Type2Fly, you pilot an air taxi by typing radio transmissions. Each correct letter adds speed, lift and stability. A typo breaks the rhythm. Use Backspace to correct it before your drive runs out.",
        image: "assets/afterlight.webp",
        alt: "A transmission beneath the air taxi shows the next letter, typing speed, accuracy and stability."
      },
      {
        title: "Light through rain",
        text: "I wanted the city to be legible at speed. A glowing jellyfish and a figure crowned in petals mark one stretch of the route. Their reflections break across the wet surface as the taxi flies between them.",
        image: "assets/holograms.webp",
        alt: "Blue and pink holograms above the rain-slick approach."
      },
      {
        title: "Out into the amber",
        text: "The route opens out from tight corridors into an expanse of ruined towers and dust. I also built an ambient mode that takes the vehicle and typing prompts out of the scene so you can watch the landscape pass.",
        image: "assets/amber.webp",
        alt: "Sunlight filters through amber dust between towers in the desert."
      }
    ]
  },
  {
    title: "35mm",
    category: "Web app",
    summary: "I built one archive for the movies, shows, books and manga I want to remember.",
    source: "https://github.com/nareshfr/35mm",
    live: "https://35mm.social/",
    poster: "assets/35mm.webp",
    featured: true,
    preview: "assets/galaxy.webm",
    slug: "35mm",
    tools: "React, Three.js, Supabase, Python",
    chapters: [
      {
        title: "Picking up where I left off",
        text: "I wanted to see the series I was halfway through alongside the books and films on my list. I built a home screen that keeps the next episode within reach. You can start from scratch or bring in your history from Netflix, Letterboxd and Goodreads.",
        image: "assets/archive.webp",
        alt: "The 35mm guest dashboard shows episode progress, recent titles and activity from friends."
      },
      {
        title: "Taste Galaxy",
        text: "A list tells me what I finished. I built Taste Galaxy to see what those choices have in common. Each title becomes a point in a three-dimensional map. Rotate it, follow a connection or zoom in on a cluster to see where genres overlap.",
        image: "assets/taste.webp",
        alt: "Taste Galaxy in the guest account with 21 titles connected across seven genre clusters."
      },
      {
        title: "Choosing together",
        text: "Taste Fusion compares two libraries and suggests a pick for the evening. For a look back, Wrap turns a month or year of watching and reading into a portrait image you can share. Choose Continue as Guest to explore the app."
      }
    ]
  },
  {
    title: "Gesture-Controlled Gaming",
    category: "Computer vision",
    summary: "I mapped hand movements to game controls with OpenCV and MediaPipe. The length of a pinch determines whether you jump or flip.",
    source: "https://github.com/nareshfr/gesture-controlled-gaming"
  },
  {
    title: "Land Tip",
    category: "Geospatial analytics",
    summary: "I worked with @Pranava116 on a platform for exploring Bengaluru through urban and geographic data.",
    source: "https://github.com/nareshfr/land-tip"
  },
  {
    title: "4oresight Apocalypse",
    category: "Web prototype",
    summary: "I built a tactical map prototype for a fictional outbreak, with survivor locations, danger zones and route options.",
    source: "https://github.com/nareshfr/4oresight_apocalypse"
  }
];
