export interface Project {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  year?: string;
  role?: string;
  stack?: string[];
  featured?: boolean;
  images?: string[];
  category: 'games' | 'web';
}

export const projects: Project[] = [
  {
    id: "web-000",
    title: "SAM",
    slug: "sam",
    excerpt: "Industrial monitoring and e-commerce SPA at Sandvik RPS. Built onboarding/tutorial systems with a non-technical content pipeline, and a full Learning Management System.",
    role: "Frontend Developer",
    year: "2025 — present",
    stack: ["React", "TypeScript", "Cypress", "Sentry"],
    featured: true,
    content: `<p><strong>SAM</strong> is the React single-page application I work on at Sandvik RPS — an industrial monitoring and e-commerce platform serving both end customers and internal teams.</p>
<h3>What I've built</h3>
<ul>
  <li><strong>Onboarding and tutorial systems</strong> — including a content pipeline that lets product managers and other non-technical contributors author and publish in-app onboarding and tutorial content without engineering involvement. Adding a new flow went from days of dev time to a self-service edit.</li>
  <li><strong>Learning Management System</strong> — a full LMS inside SAM that delivers structured learning content to end customers as part of the product offering, and is also used internally for team training. Handles content authoring, progression tracking, and assessments.</li>
</ul>
<p>Day-to-day work spans frontend feature development, API integration, end-to-end testing with Cypress, and debugging production issues via Sentry.</p>`,
    date: "2025-01-01",
    category: 'web',
    images: [
      '/images/projects/sam/image.png',
    ]
  },
  {
    id: "web-001",
    title: "Idler Survival",
    slug: "idler-survival",
    excerpt: "Idle survival game built in React. Long-running game loop, resource progression, and persistent state in the browser.",
    role: "Solo Developer",
    year: "2026",
    stack: ["React", "TypeScript", "Next.js"],
    content: `<p><strong>Idler Survival</strong> is an idle survival game built in React — gather resources, manage a small camp, and watch progress tick forward whether you're at the screen or not.</p>
<h3>What it involves</h3>
<ul>
  <li>Long-running game loop with offline progression on tab return.</li>
  <li>Persistent player state stored in the browser so progress survives reloads.</li>
  <li>Resource and upgrade systems balanced around idle pacing.</li>
</ul>`,
    date: "2026-03-01",
    category: 'web',
    images: [
      '/images/projects/idler-survival/image.png',
    ]
  },
  {
    id: "web-002",
    title: "Miniature Commissions",
    slug: "miniature-commissions",
    excerpt: "E-commerce site for a painter friend. Browse painted miniatures and place orders for custom paintjobs.",
    role: "Solo Developer",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Stripe"],
    content: `<p>An e-commerce site built for a friend who paints tabletop miniatures. Visitors can browse the existing catalogue of completed pieces and commission custom paintjobs on miniatures they own or pick from the shop.</p>
<h3>What it involves</h3>
<ul>
  <li>Product catalogue with photos of finished work.</li>
  <li>Custom commission flow — model, scheme, level of detail, and notes — wired into checkout.</li>
  <li>Payments handled through Stripe.</li>
</ul>`,
    date: "2026-04-01",
    category: 'web',
    images: [
      '/images/projects/miniature-commissions/image.png',
    ]
  },
  {
    id: "92",
    title: "Rubber Bandits",
    slug: "rubber-bandits",
    excerpt: "Networked 4-player brawler shipped at Flashbulb. Built core runtime systems for startup, spawning, and level loading.",
    role: "Gameplay & UI Programmer",
    stack: ["Unity", "C#", "Networking"],
    featured: true,
    content: `<p><strong>Rubber Bandits</strong> is a networked 4-player brawler shipped at Flashbulb Aps on Steam and consoles.</p>
<h3>What I worked on</h3>
<ul>
  <li>Designed and implemented core runtime systems — the application startup flow, player spawning, and level loading pipeline that every match depends on.</li>
  <li>Contributed to gameplay and UI programming across the project.</li>
</ul>`,
    date: "2021-10-15",
    category: 'games',
    images: [
      '/images/projects/rubber-bandits/ss_7670136a217f5ea7b4a41e4c5c3006efd9d3e873.jpg',
      '/images/projects/rubber-bandits/ss_7e4fdf8b8235e03ab2bd57a0436217f639ed5375.jpg',
      '/images/projects/rubber-bandits/ss_d34ca50ac1e7a7c0b350a5616e962fb160aa29ac.jpg',
    ]
  },
  {
    id: "138",
    title: "Trailmakers",
    slug: "trailmakers",
    excerpt: "Live-service physics-based vehicle builder. Owned core UI systems and internal tooling; shipped on Xbox and PlayStation.",
    role: "Tools & UI Programmer",
    stack: ["Unity", "C#", "Tooling"],
    featured: true,
    content: `<p><strong>Trailmakers</strong> is a live-service physics-based vehicle building game shipped at Flashbulb Aps.</p>
<h3>What I worked on</h3>
<ul>
  <li>Owned and maintained core UI systems and internal tools that optimized the asset pipeline and overall development workflow.</li>
  <li>Played a key role in shipping on Xbox and PlayStation — implementing user management, authentication flows, achievements, and matchmaking.</li>
</ul>`,
    date: "2022-06-01",
    category: 'games',
    images: [
      '/images/projects/trailmakers/ss_f434a42e9a286d57b4167d2eb77edc16b8e85f50.jpg',
    ]
  },
  {
    id: "201",
    title: "The Punchess",
    slug: "the-punchess",
    excerpt: "Chess meets fighting game. 4th project at The Game Assembly.",
    role: "Programmer",
    year: "2016",
    stack: ["C#", "Custom Engine"],
    content: `<p><strong>The Punchess</strong> blends chess with fighting-game mechanics — unusual combat rules on top of a turn-based board.</p>
<p>This was the fourth project during the first year at The Game Assembly. The team was starting to find its rhythm and the scope tightened up significantly from earlier projects.</p>`,
    date: "2016-05-01",
    category: 'games',
    images: [
      '/images/projects/the-punchess/1764a-thepunchess4.png',
      '/images/projects/the-punchess/38fb9-thepunchess1.png',
      '/images/projects/the-punchess/491b6-thepunchess3.png',
      '/images/projects/the-punchess/8d287-thepunchess2.png'
    ]
  },
  {
    id: "207",
    title: "Terra Cristallum",
    slug: "terra-cristallum",
    excerpt: "First project at The Game Assembly. A baptism by fire.",
    role: "Programmer",
    year: "2015",
    stack: ["C#", "Custom Engine"],
    content: `<p><strong>Terra Cristallum</strong> was the first project at The Game Assembly. It kicked off a week into the program, when none of us really knew what we were doing.</p>
<p>Despite that, the project shipped and the team learned an enormous amount about collaboration, source control, and what it actually takes to build something in a group.</p>`,
    date: "2015-11-01",
    category: 'games',
    images: [
      '/images/projects/terra-cristallum/TerraCristallum1.jpg',
      '/images/projects/terra-cristallum/TerraCristallum3.jpg',
      '/images/projects/terra-cristallum/TerraCristallum4.jpg',
      '/images/projects/terra-cristallum/TerraCristallum5.jpg',
    ]
  },
  {
    id: "216",
    title: "Recon",
    slug: "recon",
    excerpt: "Top-down stealth game with AI perception and patrol systems.",
    role: "Programmer",
    year: "2016",
    stack: ["C++", "Custom Engine"],
    content: `<p><strong>Recon</strong> was the first project of year two at The Game Assembly — a top-down stealth game built around enemy perception, patrol behaviors, and line-of-sight gameplay.</p>
<p>The AI systems were the central challenge: designing perception that feels fair to play against while still punishing careless play.</p>`,
    date: "2016-09-01",
    category: 'games',
    images: [
      '/images/projects/recon/00905-1.jpg',
      '/images/projects/recon/2307c-4.jpg',
      '/images/projects/recon/c363d-2.jpg',
    ]
  },
  {
    id: "220",
    title: "Les Murs",
    slug: "les-murs",
    excerpt: "First project written in C++. The transition from C# was not gentle.",
    role: "Programmer",
    year: "2016",
    stack: ["C++", "Custom Engine"],
    content: `<p><strong>Les Murs</strong> was the first project written in C++ at The Game Assembly.</p>
<p>The transition from C# to C++ was a steep learning curve — manual memory management, ownership, and the much more literal compiler all took getting used to. Invaluable experience, even if it hurt.</p>`,
    date: "2016-12-01",
    category: 'games',
    images: [
      '/images/projects/les-murs/LesMurs-1.jpg',
      '/images/projects/les-murs/LesMurs-2.jpg',
      '/images/projects/les-murs/LesMurs-3.jpg',
      '/images/projects/les-murs/LesMurs-4.jpg',
    ]
  },
  {
    id: "229",
    title: "Hayashi",
    slug: "hayashi",
    excerpt: "Character-driven action game. Focused on controls, animation, and game feel.",
    role: "Gameplay Programmer",
    year: "2017",
    stack: ["C++", "Custom Engine"],
    content: `<p>By the time <strong>Hayashi</strong> started, C++ had begun to make sense and the team flow was good. It's still one of my favorites from The Game Assembly.</p>
<p>I focused on the control scheme and creating a smooth, responsive player experience.</p>
<h3>My main contributions</h3>
<ul>
  <li>Player controls — input handling, state transitions, movement feel</li>
  <li>Animation integration and blending</li>
  <li>Feedback systems — hit pauses, camera shake, and responsiveness polish</li>
</ul>`,
    date: "2017-04-01",
    category: 'games',
    images: [
      '/images/projects/hayashi/Hayashi2-1-2.png',
    ]
  }
];

export function getProject(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map(p => p.slug);
}

export function getProjectsByCategory(category: Project['category']): Project[] {
  return projects.filter(p => p.category === category);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter(p => p.featured);
}
