import { NextResponse } from 'next/server';

// This would typically come from a database
const projects = [
  {
    id: 1,
    title: "Modern Next.js 14 Portfolio",
    description: "Embark on a journey through my professional evolution with the \"Modern Next.js Portfolio\" - a dynamic showcase of my skills, experiences, and passion for web development. Crafted with precision and powered by Next.js, this portfolio is more than just a static display; it's an immersive experience that reflects the cutting edge of modern web technologies.",
    image: "/projects/project-1.png",
    link: "https://example.com",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/example/portfolio",
    live: "https://portfolio.example.com"
  },
  {
    id: 2,
    title: "Interactive Cards Portfolio",
    description: "Step into the extraordinary world of my professional journey through the \"Interactive Cards Portfolio\" - an innovative and visually captivating platform that redefines the traditional portfolio experience. Ditching the conventional static layout, this portfolio leverages interactive cards to showcase my skills, projects, and personality in an engaging and dynamic manner.",
    image: "/projects/project-2.png",
    link: "https://example.com",
    technologies: ["React", "CSS3", "JavaScript", "GSAP"],
    github: "https://github.com/example/interactive-portfolio",
    live: "https://interactive.example.com"
  },
  {
    id: 3,
    title: "Space Themed Website",
    description: "Embark on an interstellar journey with my \"Space Themed Website\", a mesmerizing space-themed website that invites you to explore the cosmic wonders beyond our world. Immerse yourself in an awe-inspiring digital experience that blends cutting-edge design with the mysteries of the universe.",
    image: "/projects/project-3.png",
    link: "https://example.com",
    technologies: ["Three.js", "WebGL", "JavaScript", "CSS3"],
    github: "https://github.com/example/space-website",
    live: "https://space.example.com"
  }
];

export async function GET() {
  try {
    // Simulate database delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return NextResponse.json(projects);
  } catch (error) {
    console.error('Projects API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, image, link, technologies } = body;

    // Validate input
    if (!title || !description) {
      return NextResponse.json(
        { error: 'Title and description are required' },
        { status: 400 }
      );
    }

    // Here you would save to database
    const newProject = {
      id: projects.length + 1,
      title,
      description,
      image: image || "/projects/default.png",
      link: link || "#",
      technologies: technologies || [],
      github: "",
      live: ""
    };

    console.log('New project added:', newProject);

    return NextResponse.json(newProject, { status: 201 });
  } catch (error) {
    console.error('Add project error:', error);
    return NextResponse.json(
      { error: 'Failed to add project' },
      { status: 500 }
    );
  }
} 