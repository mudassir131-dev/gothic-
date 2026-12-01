import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Wrench,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ProjectPreview } from '../components/visuals/ProjectPreview';

export function ProjectCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Case Study | Mudassir · Elkhalida Studios`;
    }
  }, [project]);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-[#2563EB]">
          Not Found
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-zinc-950">
          Project case study not found
        </h1>
        <p className="mt-3 text-sm text-zinc-600">
          The project you are looking for may have moved or does not exist.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Projects</span>
      </Link>

      {/* Case Study Header */}
      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          {project.categories.map((cat) => (
            <span
              key={cat}
              className="rounded-full bg-blue-50 px-3 py-1 font-mono text-[11px] font-medium text-[#2563EB]"
            >
              {cat}
            </span>
          ))}
          <span className="font-mono text-xs text-zinc-500">{project.year}</span>
        </div>

        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-2 text-lg font-medium text-zinc-700">{project.subtitle}</p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600">
          {project.caseStudy.overview}
        </p>

        {/* Action links */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:border-zinc-950"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View on GitHub</span>
            </a>
          )}
        </div>
      </header>

      {/* Visual Showcase */}
      <div className="mt-10 rounded-3xl border border-zinc-200/90 bg-white p-4 shadow-[0_16px_44px_rgba(10,10,10,0.06)] sm:p-6">
        <ProjectPreview project={project} />
      </div>

      {/* Metadata strip */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-4">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            <Layers className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            <span>My Role</span>
          </div>
          <p className="mt-2 text-sm font-semibold text-zinc-950">{project.role}</p>
        </div>

        <div className="rounded-2xl border border-zinc-200/90 bg-white p-4">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            <Wrench className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            <span>Tech Stack</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-800"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200/90 bg-white p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Current Status
          </p>
          <p className="mt-2 text-sm font-semibold text-zinc-950">{project.status}</p>
        </div>
      </div>

      {/* Structured Case Study Content */}
      <div className="mt-12 space-y-10">
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-zinc-950">The Problem</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              {project.caseStudy.problem}
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-zinc-950">My Contribution</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              {project.caseStudy.myRole}
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-zinc-950">Key Features</h2>
          <ul className="mt-4 space-y-3">
            {project.caseStudy.keyFeatures.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-700">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-zinc-950">Design Decisions</h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-4 text-sm leading-relaxed text-zinc-600">
              {project.caseStudy.designDecisions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-zinc-200/90 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-zinc-950">Challenges Faced</h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-4 text-sm leading-relaxed text-zinc-600">
              {project.caseStudy.challengesFaced.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-zinc-950">
              What I Changed &amp; Improved
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-4 text-sm leading-relaxed text-zinc-600">
              {project.caseStudy.improvements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-zinc-950 bg-zinc-950 p-6 text-white">
            <h2 className="font-display text-lg font-bold text-white">Result &amp; Status</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {project.caseStudy.resultOrStatus}
            </p>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-[#2563EB] hover:text-white"
              >
                <span>Discuss a Similar Project</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Next Project Footer Card */}
      <div className="mt-14 border-t border-zinc-200/80 pt-8">
        <Link
          to={`/projects/${nextProject.slug}`}
          className="group flex items-center justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-950"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              Next Case Study
            </p>
            <p className="mt-1 font-display text-xl font-bold text-zinc-950 group-hover:text-[#2563EB]">
              {nextProject.title}
            </p>
            <p className="mt-0.5 text-sm text-zinc-600">{nextProject.subtitle}</p>
          </div>
          <ArrowRight
            className="h-5 w-5 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-[#2563EB]"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
