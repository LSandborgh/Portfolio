import Link from "next/link";
import { GradientText } from "./components/GradientText";

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-4rem)] flex items-center">
      <div className="container mx-auto px-8 py-20 flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
        {/* Left: Intro + Experience */}
        <div className="flex-1 max-w-xl">
          <img
            src="/images/lukas-headshot.png"
            alt="Portrait of Lukas Sandborgh"
            className="w-20 h-20 rounded-full object-cover border border-gray-800 mb-6 shadow-lg"
          />
          <p className="text-xs uppercase tracking-[0.2em] text-green-400 mb-4 font-mono">
            &gt; Frontend Developer
          </p>
          <h1 className="text-5xl md:text-6xl mb-4 leading-tight">
            <GradientText className="block">Lukas</GradientText>
            <GradientText className="block">Sandborgh</GradientText>
          </h1>
          <p className="text-gray-300 leading-relaxed mb-8">
            Frontend developer with a background in game programming, focused on
            building fullstack applications with strong UX and real-time systems.
            Five years of shipping interactive software under performance
            constraints gives me a different angle on the web.
          </p>
          <div className="flex flex-wrap gap-6 text-sm text-gray-400 mb-10">
            <a
              href="https://github.com/LSandborgh"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/lukas-sandborgh-879b6313b/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <a
              href="/lukas-sandborgh-cv.pdf"
              download
              className="inline-flex items-center gap-1.5 text-green-400 hover:text-green-200 transition-colors"
            >
              <span aria-hidden>↓</span> Download CV
            </a>
          </div>

          <div className="border-t border-gray-800 pt-8 space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-5 font-medium">
                Experience
              </p>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-gray-200">Sandvik RPS</span>
                    <span className="text-gray-500 text-sm">2025 – present</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">Frontend Developer</p>
                  <p className="text-sm text-gray-400 leading-relaxed mt-2">
                    Building and maintaining a React SPA for industrial monitoring
                    and e-commerce. Designed onboarding and tutorial systems,
                    integrated backend APIs and async data flows, wrote Cypress
                    end-to-end tests, and resolved bugs and performance issues
                    through Sentry monitoring.
                  </p>
                </div>
                <div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-gray-200">Flashbulb Aps</span>
                    <span className="text-gray-500 text-sm">2017 – 2023</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">Game Programmer</p>
                  <p className="text-sm text-gray-400 leading-relaxed mt-2">
                    Shipped two AA Unity titles. On <span className="text-gray-300">Trailmakers</span>,
                    owned core UI systems and internal tools that optimized the
                    asset pipeline, and drove the Xbox and PlayStation launches
                    — user management, auth flows, achievements and matchmaking.
                    On <span className="text-gray-300">Rubber Bandits</span>, designed runtime systems
                    including application startup, spawning, and level loading.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-5 font-medium">
                Education
              </p>
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-gray-200">Malmö Media Institute</span>
                    <span className="text-gray-500 text-sm">2024 – 2025</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">Frontend Development</p>
                </div>
                <div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-gray-200">The Game Assembly</span>
                    <span className="text-gray-500 text-sm">2015 – 2017</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">Game Programming</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Right: Project tree + Stack */}
        <div className="font-mono shrink-0 flex flex-col gap-12">
          <div>
            <p className="text-5xl mb-4 animate-pop-in stagger-1">
              <GradientText>Projects</GradientText>
            </p>
            <div className="flex flex-col gap-2 pl-4 border-l border-gray-700">
              <Link
                href="/projects#web"
                className="project-link animate-pop-in stagger-2 text-gray-300 hover:text-white flex items-center gap-2 group"
              >
                <span className="project-arrow text-gray-600 group-hover:text-green-400">→</span>
                Web
              </Link>
              <Link
                href="/projects#games"
                className="project-link animate-pop-in stagger-3 text-gray-300 hover:text-white flex items-center gap-2 group"
              >
                <span className="project-arrow text-gray-600 group-hover:text-green-400">→</span>
                Games
              </Link>
            </div>
          </div>

          <div className="animate-pop-in stagger-4">
            <p className="text-5xl mb-4">
              <GradientText>Stack</GradientText>
            </p>
            <div className="flex flex-col gap-4 pl-4 border-l border-gray-700 text-sm">
              <div className="animate-pop-in stagger-5">
                <p className="text-gray-300">Frontend</p>
                <p className="text-gray-500 mt-1">React · Next.js · TypeScript · CSS</p>
              </div>
              <div className="animate-pop-in stagger-6">
                <p className="text-gray-300">Backend</p>
                <p className="text-gray-500 mt-1">Node · Express · Firebase</p>
              </div>
              <div className="animate-pop-in stagger-7">
                <p className="text-gray-300">Game dev</p>
                <p className="text-gray-500 mt-1">C++ · C# · Unity</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
