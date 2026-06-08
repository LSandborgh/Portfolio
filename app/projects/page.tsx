import { projects } from '@/lib/projects';
import { SectionTitle } from '../components/SectionTitle';
import { ProjectCard } from '../components/ProjectCard';
import { FeaturedProjectCard } from '../components/FeaturedProjectCard';
import { HeroProjectCard } from '../components/HeroProjectCard';

export default function ProjectsPage() {
  const webProjects = projects.filter((p) => p.category === 'web');
  const webFeatured = webProjects.filter((p) => p.featured);
  const webOther = webProjects.filter((p) => !p.featured);
  const gameProjects = projects.filter((p) => p.category === 'games');
  const featuredGames = gameProjects.filter((p) => p.featured);
  const otherGames = gameProjects.filter((p) => !p.featured);

  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-8 py-20 max-w-6xl">

        <header className="mb-20">
          <h1 className="font-heading text-4xl md:text-5xl text-green-400 mb-4">Projects</h1>
          <p className="text-gray-400 max-w-2xl leading-relaxed">
            A mix of shipped games and web work. The games were built in teams under real
            production constraints — systems thinking and performance work I now apply on the web.
          </p>
        </header>

        {/* Web Section */}
        <section className="mb-28">
          <SectionTitle
            id="web"
            title="Web"
            subTitle="Fullstack and frontend projects — the direction I'm building toward."
          />
          {webProjects.length > 0 ? (
            <>
              {webFeatured.length > 0 && (
                <div className="flex flex-col gap-12 mb-12">
                  {webFeatured.map((p) => (
                    <HeroProjectCard key={p.id} project={p} />
                  ))}
                </div>
              )}
              {webOther.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {webOther.map((p) => (
                    <ProjectCard key={p.id} project={p} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="border border-dashed border-gray-800 rounded-lg p-10 text-center">
              <p className="text-gray-500 text-sm mb-2">
                First web projects are in progress.
              </p>
              <p className="text-gray-600 text-xs">
                Check{' '}
                <a
                  href="https://github.com/LSandborgh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-green-400 transition-colors"
                >
                  GitHub
                </a>
                {' '}for works-in-progress in the meantime.
              </p>
            </div>
          )}
        </section>

        <div className="border-t border-gray-800 mb-28" />

        {/* Games Section */}
        <section>
          <SectionTitle
            id="games"
            title="Games"
            subTitle="Shipped titles and school projects. Systems, tools, networking, and game feel."
          />

          {featuredGames.length > 0 && (
            <div className="flex flex-col gap-20 mb-20">
              {featuredGames.map((p, i) => (
                <FeaturedProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>
          )}

          {otherGames.length > 0 && (
            <>
              {featuredGames.length > 0 && (
                <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-8 font-medium">
                  More
                </p>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherGames.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            </>
          )}
        </section>

      </div>
    </main>
  );
}
