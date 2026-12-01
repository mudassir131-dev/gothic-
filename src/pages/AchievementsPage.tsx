import { useEffect, useState } from 'react';
import { ExternalLink, GitBranch, Github, FolderGit2, Users } from 'lucide-react';
import { SITE } from '../data/site';

interface GitHubStats {
  public_repos: number;
  followers: number;
  following: number;
}

export function AchievementsPage() {
  const [graphError, setGraphError] = useState(false);
  const [ghStats, setGhStats] = useState<GitHubStats | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${SITE.githubUsername}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.public_repos === 'number') {
          setGhStats({
            public_repos: data.public_repos,
            followers: data.followers ?? 0,
            following: data.following ?? 0,
          });
        }
      })
      .catch(() => {
        /* graceful fallback handled in UI */
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="w-full overflow-x-hidden px-6 sm:px-10 lg:px-16">
      <div className="mx-auto flex min-h-dvh max-w-6xl flex-col justify-center pb-24 pt-8 lg:pb-20">
        {/* Certificates Section */}
        <section aria-labelledby="certificates-heading">
          <h1
            id="certificates-heading"
            className="font-display text-[22px] font-medium tracking-tight text-[#7A90A6] sm:text-[24px]"
          >
            Certificates
          </h1>

          <div className="mt-4 flex justify-start">
            <div className="w-full max-w-[420px] overflow-hidden border border-zinc-400/80 bg-white shadow-2xs">
              <img
                src="/certificate-skilldunia.jpg"
                alt="Skill Dunia Edutech Certificate of Participation awarded to Mudasir Ahmad Paray for Career Guidance Webinar"
                loading="lazy"
                className="block h-auto w-full object-contain"
              />
            </div>
          </div>
        </section>

        {/* Bottom 2-Column Row: GitHub Contributions + Live Activity Summary */}
        <section
          aria-labelledby="github-heading"
          className="mt-10 grid items-center gap-8 lg:grid-cols-12"
        >
          {/* Left: GitHub Contributions Graph */}
          <div className="lg:col-span-7">
            <h2
              id="github-heading"
              className="text-center font-display text-[20px] font-medium tracking-tight text-[#7A90A6] sm:text-[22px]"
            >
              GitHub Contributions
            </h2>

            <div className="mt-5 flex items-center justify-center">
              {!graphError ? (
                <div className="w-full overflow-x-auto">
                  <img
                    src={`https://ghchart.rshah.org/22c55e/${SITE.githubUsername}`}
                    alt={`GitHub contribution calendar for ${SITE.githubUsername}`}
                    loading="lazy"
                    onError={() => setGraphError(true)}
                    className="mx-auto w-full max-w-[620px]"
                  />
                </div>
              ) : (
                <div className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-5 text-center">
                  <p className="text-sm font-medium text-zinc-800">
                    GitHub contribution chart is temporarily unavailable.
                  </p>
                  <a
                    href={SITE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View @{SITE.githubUsername} on GitHub</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right: Clean GitHub Activity Overview */}
          <div className="lg:col-span-5">
            <h2 className="text-center font-display text-[20px] font-medium tracking-tight text-[#7A90A6] sm:text-[22px]">
              GitHub Activity
            </h2>

            <div className="mt-5 rounded-xl border border-zinc-300/80 bg-white p-5">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
                <div className="flex items-center gap-2">
                  <Github className="h-4 w-4 text-zinc-900" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold text-zinc-900">
                    @{SITE.githubUsername}
                  </span>
                </div>
                <a
                  href={SITE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline"
                >
                  <span>Profile</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg bg-zinc-50 p-3">
                  <FolderGit2 className="mx-auto h-4 w-4 text-zinc-700" aria-hidden="true" />
                  <p className="mt-1.5 font-display text-lg font-bold text-zinc-950">
                    {ghStats ? ghStats.public_repos : '—'}
                  </p>
                  <p className="text-[11px] text-zinc-500">Repos</p>
                </div>
                <div className="rounded-lg bg-zinc-50 p-3">
                  <Users className="mx-auto h-4 w-4 text-zinc-700" aria-hidden="true" />
                  <p className="mt-1.5 font-display text-lg font-bold text-zinc-950">
                    {ghStats ? ghStats.followers : '—'}
                  </p>
                  <p className="text-[11px] text-zinc-500">Followers</p>
                </div>
                <div className="rounded-lg bg-zinc-50 p-3">
                  <GitBranch className="mx-auto h-4 w-4 text-zinc-700" aria-hidden="true" />
                  <p className="mt-1.5 font-display text-lg font-bold text-zinc-950">Active</p>
                  <p className="text-[11px] text-zinc-500">Open Source</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
