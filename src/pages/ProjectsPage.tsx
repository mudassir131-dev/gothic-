import { Github } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ProjectPreview } from '../components/visuals/ProjectPreview';
import { MouseFollowModel } from '../components/visuals/MouseFollowModel';

export function ProjectsPage() {
  return (
    <div className="w-full overflow-x-hidden px-6 sm:px-10 lg:h-dvh lg:overflow-hidden lg:px-12 xl:px-16">
      <div className="grid min-h-dvh items-center gap-8 pb-24 pt-6 lg:h-full lg:min-h-0 lg:grid-cols-12 lg:gap-10 lg:pb-16 lg:pt-0">
        {/* Left 3D Model Column */}
        <aside className="flex items-center justify-center lg:col-span-4 lg:translate-y-8">
          <MouseFollowModel
            src="/projects-model.glb"
            alt="Interactive 3D medieval sword model on Projects page"
            orientation="0deg 90deg 0deg"
            baseAzimuthDeg={0}
            polarDeg={90}
            radius="112%"
            fieldOfView="30deg"
            shadowIntensity="0"
            rotationPerSecond="42deg"
            className="h-[380px] sm:h-[480px] lg:h-[600px]"
          />
        </aside>

        {/* Right Horizontal Project Cards Stack — clean, static, no hover highlight */}
        <section
          aria-label="Projects list"
          className="flex flex-col justify-center space-y-4 lg:col-span-8 lg:pr-4"
        >
          {PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col items-start gap-5 rounded-xl border border-zinc-400/65 bg-white px-4 py-3.5 sm:flex-row sm:items-center"
            >
              {/* Left Compact Thumbnail */}
              <div className="w-full shrink-0 overflow-hidden rounded-lg sm:w-[215px]">
                <ProjectPreview project={project} compact />
              </div>

              {/* Right Title + GitHub Pill + Concise Description */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display text-[17px] font-bold tracking-tight text-zinc-900">
                    {project.title}
                  </h2>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-800"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>

                <p className="mt-2 text-[13.5px] font-light leading-[1.65] text-zinc-600 sm:text-[14px]">
                  {project.summary}
                </p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
