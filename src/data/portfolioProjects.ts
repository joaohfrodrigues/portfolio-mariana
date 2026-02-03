export interface ProjectImage {
  url: string;
  type: 'main' | 'side'; // Main images are larger, side images are smaller
}

export interface PortfolioProject {
  id: number;
  title: string;
  category: string;
  description: string;
  details: string[];
  tags: string[];
  year: number;
  image: string; // Main thumbnail for cards
  images: ProjectImage[]; // All images with their display types
  folder: string; // Folder name in public/projects/
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 1,
    title: "Contemporary Minimalism",
    category: "interior design",
    description: "A minimalist approach to modern living spaces, focusing on clean lines, natural materials, and functional aesthetics. This project explores the balance between form and function in residential design.",
    details: [
      "The design emphasizes open spaces and natural light, creating an atmosphere of calm and clarity.",
      "Material selection focuses on sustainability and timeless appeal."
    ],
    tags: ["Interior Design", "Minimalism", "Residential"],
    year: 2025,
    image: "/1.png",
    folder: "contemporary-minimalism",
    images: [{ url: "/1.png", type: "main" }]
  },
  {
    id: 2,
    title: "Urban Sanctuary",
    category: "architecture & design",
    description: "Creating peaceful retreats within urban environments. This collection showcases how thoughtful design can transform compact city spaces into serene sanctuaries.",
    details: [
      "Strategic use of vertical space and natural elements to maximize comfort.",
      "Integration of biophilic design principles to enhance wellbeing."
    ],
    tags: ["Architecture", "Urban Design", "Wellness"],
    year: 2025,
    image: "/2.png",
    folder: "urban-sanctuary",
    images: [{ url: "/2.png", type: "main" }]
  },
  {
    id: 3,
    title: "Material Studies",
    category: "product design",
    description: "An exploration of textures, materials, and tactile experiences in product design. This series focuses on the relationship between material properties and aesthetic expression.",
    details: [
      "Research into sustainable and innovative materials for contemporary design.",
      "Emphasis on craftsmanship and attention to detail."
    ],
    tags: ["Product Design", "Materials", "Craftsmanship"],
    year: 2024,
    image: "/3.png",
    folder: "material-studies",
    images: [{ url: "/3.png", type: "main" }]
  },
  {
    id: 4,
    title: "Novais",
    category: "sculptural design",
    description: "Inspired by natural forms and organic shapes, this project explores the intersection of art and functional design through sculptural elements.",
    details: [
      "Each piece is designed to create a dialogue between space and form.",
      "Focus on creating visual harmony through asymmetry and natural curves."
    ],
    tags: ["Sculpture", "Art", "Organic Design"],
    year: 2024,
    image: "/4.png",
    folder: "novais",
    images: [
      { url: "/projects/novais/1.jpg", type: "main" },
      { url: "/projects/novais/2.jpg", type: "side" },
      { url: "/projects/novais/3.jpg", type: "side" },
      { url: "/projects/novais/4.jpg", type: "side" },
      { url: "/projects/novais/5.jpg", type: "side" }
    ]
  },
  {
    id: 5,
    title: "Light & Shadow",
    category: "photography",
    description: "A photographic study exploring the interplay of light and shadow in architectural and product contexts. This series captures the ephemeral nature of natural light.",
    details: [
      "Shot entirely with natural lighting to capture authentic moments.",
      "Focus on composition and the emotional impact of shadow play."
    ],
    tags: ["Photography", "Lighting", "Visual Arts"],
    year: 2024,
    image: "/5.png",
    folder: "light-shadow",
    images: [{ url: "/5.png", type: "main" }]
  },
  {
    id: 6,
    title: "Artisan Collection",
    category: "product photography",
    description: "Product photography showcasing handcrafted items with emphasis on texture, detail, and the story behind each piece. A celebration of traditional craftsmanship.",
    details: [
      "Each photograph tells a story of skill and dedication.",
      "Styling focuses on authenticity and natural presentation."
    ],
    tags: ["Photography", "Product Design", "Craftsmanship"],
    year: 2024,
    image: "/6.png",
    folder: "artisan-collection",
    images: [{ url: "/6.png", type: "main" }]
  },
  {
    id: 7,
    title: "Botanical Wellness",
    category: "product photography",
    description: "A serene collection celebrating natural wellness products. This series combines product photography with botanical elements to create a sense of tranquility and connection to nature.",
    details: [
      "Styling emphasizes the natural properties and origins of each product.",
      "Color palette inspired by earth tones and natural materials."
    ],
    tags: ["Photography", "Wellness", "Botanical"],
    year: 2024,
    image: "/7.png",
    folder: "botanical-wellness",
    images: [{ url: "/7.png", type: "main" }]
  },
  {
    id: 8,
    title: "Textures & Tones",
    category: "still life photography",
    description: "An artistic exploration of texture and color in still life composition. This project focuses on creating visual narratives through carefully curated objects and materials.",
    details: [
      "Each composition is designed to evoke emotion and contemplation.",
      "Focus on monochromatic and neutral color schemes."
    ],
    tags: ["Photography", "Still Life", "Composition"],
    year: 2024,
    image: "/8.png",
    folder: "textures-tones",
    images: [{ url: "/8.png", type: "main" }]
  },
  {
    id: 9,
    title: "Natural Elements",
    category: "product styling",
    description: "Product styling that brings together natural elements and contemporary design. This series showcases how organic materials can enhance product presentation.",
    details: [
      "Integration of plants, stones, and natural textiles in styling.",
      "Focus on creating harmonious compositions that feel effortless."
    ],
    tags: ["Styling", "Photography", "Natural Design"],
    year: 2023,
    image: "/9.png",
    folder: "natural-elements",
    images: [{ url: "/9.png", type: "main" }]
  },
  {
    id: 10,
    title: "Serenity Series",
    category: "lifestyle photography",
    description: "A lifestyle photography series capturing moments of peace and mindfulness. This project explores the visual language of wellness and self-care.",
    details: [
      "Soft, diffused lighting creates an atmosphere of calm.",
      "Composition emphasizes space, breath, and tranquility."
    ],
    tags: ["Photography", "Lifestyle", "Wellness"],
    year: 2023,
    image: "/10.png",
    folder: "serenity-series",
    images: [{ url: "/10.png", type: "main" }]
  },
  {
    id: 11,
    title: "Minimalist Moments",
    category: "product photography",
    description: "Clean, minimalist product photography that lets the subject speak for itself. This final piece in the collection embodies simplicity and refined aesthetic.",
    details: [
      "Stripped-back styling to highlight product form and quality.",
      "Use of negative space to create visual impact."
    ],
    tags: ["Photography", "Minimalism", "Product Design"],
    year: 2023,
    image: "/11.png",
    folder: "minimalist-moments",
    images: [{ url: "/11.png", type: "main" }]
  }
];
