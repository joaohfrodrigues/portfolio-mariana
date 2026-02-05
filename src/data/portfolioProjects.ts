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
    title: "Product Photography",
    category: "product photography",
    description: "A curated selection of product photography focused on texture, material, and form.",
    details: [
      "Lighting and composition emphasize the tactile qualities of each product.",
      "Series captured across multiple setups to highlight finish and scale."
    ],
    tags: ["Photography", "Product", "Studio"],
    year: 2024,
    image: "/projects/1_product_photography/1.png",
    folder: "1_product_photography",
    images: [
      { url: "/projects/1_product_photography/1.png", type: "main" },
      { url: "/projects/1_product_photography/2.jpeg", type: "side" },
      { url: "/projects/1_product_photography/3.jpeg", type: "side" },
      { url: "/projects/1_product_photography/4.png", type: "side" },
      { url: "/projects/1_product_photography/5.jpeg", type: "side" },
      { url: "/projects/1_product_photography/6.png", type: "side" },
      { url: "/projects/1_product_photography/7.jpg", type: "side" },
      { url: "/projects/1_product_photography/8.png", type: "side" },
      { url: "/projects/1_product_photography/9.png", type: "side" },
      { url: "/projects/1_product_photography/10.png", type: "side" }
    ]
  },
  {
    id: 2,
    title: "Technical Drawings",
    category: "technical drawings",
    description: "Detailed technical drawings showcasing precision, scale, and construction logic.",
    details: [
      "Layouts emphasize clarity and technical accuracy.",
      "Drawings include multiple views for comprehensive documentation."
    ],
    tags: ["Drafting", "Technical", "Documentation"],
    year: 2024,
    image: "/projects/2_technical_drawings/1.jpg",
    folder: "2_technical_drawings",
    images: [
      { url: "/projects/2_technical_drawings/1.jpg", type: "main" },
      { url: "/projects/2_technical_drawings/2.jpg", type: "side" },
      { url: "/projects/2_technical_drawings/3.jpg", type: "side" },
      { url: "/projects/2_technical_drawings/4.jpg", type: "side" },
      { url: "/projects/2_technical_drawings/5.jpg", type: "side" },
      { url: "/projects/2_technical_drawings/6.jpg", type: "side" },
      { url: "/projects/2_technical_drawings/7.jpg", type: "side" },
      { url: "/projects/2_technical_drawings/8.jpg", type: "side" },
      { url: "/projects/2_technical_drawings/9.jpg", type: "side" },
      { url: "/projects/2_technical_drawings/10.jpg", type: "side" }
    ]
  },
  {
    id: 3,
    title: "3D Modelling",
    category: "3d modelling",
    description: "Explorations in 3D modelling focused on form development and material studies.",
    details: [
      "Models refined through iterative geometry and lighting tests.",
      "Renders highlight surface quality and spatial depth."
    ],
    tags: ["3D", "Modelling", "Rendering"],
    year: 2024,
    image: "/projects/3_3d_modelling/2.jpg",
    folder: "3_3d_modelling",
    images: [
      { url: "/projects/3_3d_modelling/2.jpg", type: "main" },
      { url: "/projects/3_3d_modelling/3.png", type: "side" },
      { url: "/projects/3_3d_modelling/4.jpg", type: "side" },
      { url: "/projects/3_3d_modelling/5.png", type: "side" },
      { url: "/projects/3_3d_modelling/6.png", type: "side" },
      { url: "/projects/3_3d_modelling/7.png", type: "side" }
    ]
  },
  {
    id: 4,
    title: "Digital Mockups",
    category: "digital mockups",
    description: "Digital mockups exploring layout, branding, and product presentation.",
    details: [
      "Compositions balance typography, spacing, and visual hierarchy.",
      "Mockups iterate across multiple formats and contexts."
    ],
    tags: ["Mockups", "Layout", "Design"],
    year: 2024,
    image: "/projects/4_digital_mockups/1.jpg",
    folder: "4_digital_mockups",
    images: [
      { url: "/projects/4_digital_mockups/1.jpg", type: "main" },
      { url: "/projects/4_digital_mockups/2.jpg", type: "side" },
      { url: "/projects/4_digital_mockups/3.jpg", type: "side" },
      { url: "/projects/4_digital_mockups/4.png", type: "side" },
      { url: "/projects/4_digital_mockups/5.jpg", type: "side" }
    ]
  },
  {
    id: 5,
    title: "Interior Design Project",
    category: "interior design",
    description: "Interior design project focused on spatial planning and refined material choices.",
    details: [
      "Design balances functionality with warm, modern finishes.",
      "Layouts prioritize flow, light, and comfort."
    ],
    tags: ["Interior", "Design", "Spatial"],
    year: 2024,
    image: "/projects/5_interior_design_project/2.png",
    folder: "5_interior_design_project",
    images: [
      { url: "/projects/5_interior_design_project/2.png", type: "main" },
      { url: "/projects/5_interior_design_project/3.png", type: "side" },
      { url: "/projects/5_interior_design_project/4.png", type: "side" },
      { url: "/projects/5_interior_design_project/6.png", type: "side" }
    ]
  }
];
