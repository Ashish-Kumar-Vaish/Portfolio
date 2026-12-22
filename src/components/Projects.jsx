import { useCallback, useEffect, useRef, useState } from "react";
import Arrow from "./icons/Arrow";
import WavyText from "./ui/WavyText";
import ProjectModal from "./ProjectModal";
import resolveAssetUrl from "../utils/assetUrl";

const CLOSE_ANIMATION_MS = 650;

const Projects = ({ projects = [], githubUrl }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [closing, setClosing] = useState(false);

  const closeTimer = useRef(null);
  const closingRef = useRef(false);
  const lastFocusedElement = useRef(null);

  useEffect(() => {
    return () => {
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  const openProject = (index, trigger) => {
    lastFocusedElement.current = trigger || document.activeElement;
    setActiveIndex(index);
    setClosing(false);
    closingRef.current = false;
  };

  const closeProject = useCallback(() => {
    if (closingRef.current) {
      return;
    }

    closingRef.current = true;
    setClosing(true);

    window.clearTimeout(closeTimer.current);

    closeTimer.current = window.setTimeout(() => {
      setActiveIndex(null);
      setClosing(false);
      closingRef.current = false;
      lastFocusedElement.current?.focus?.();
    }, CLOSE_ANIMATION_MS);
  }, []);

  const showNextProject = useCallback(() => {
    if (!projects.length) {
      return;
    }

    setActiveIndex((current) =>
      current === null ? 0 : (current + 1) % projects.length,
    );
  }, [projects.length]);

  const hasProjects = projects.length > 0;
  const activeProject =
    activeIndex !== null && hasProjects ? projects[activeIndex] : null;
  const nextProject =
    activeIndex !== null && hasProjects
      ? projects[(activeIndex + 1) % projects.length]
      : null;

  return (
    <section
      id="projects"
      className="section-pad flex min-h-svh flex-col justify-center max-[759px]:pt-24"
      aria-label="Work"
    >
      <div className="page-container">
        <div className="mb-[clamp(0.85rem,1.7vw,1.35rem)] flex items-baseline justify-between gap-[clamp(1rem,3vw,2rem)]">
          <p className="script-note max-w-[34ch] min-w-0" data-reveal>
            A few things I&apos;ve built.
          </p>

          {githubUrl && (
            <a
              className="group/link mono flex w-fit flex-none items-center gap-[0.45rem] whitespace-nowrap text-ink-2 transition-colors duration-250 ease-brand hover:text-accent"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
            >
              GitHub
              <Arrow
                className="flex-none transition-transform duration-350 ease-brand group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                size={12}
              />
            </a>
          )}
        </div>

        <div>
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              className="group grid w-full grid-cols-[minmax(0,1fr)_clamp(88px,12vw,190px)_2.5rem] items-center gap-[clamp(1rem,2.5vw,2.5rem)] border-t border-line py-[clamp(1.4rem,2.8vw,2.3rem)] text-left last:border-b max-[760px]:grid-cols-[minmax(0,1fr)_84px_1rem] max-[760px]:gap-[0.85rem] max-[520px]:grid-cols-[minmax(0,1fr)_72px_0.9rem] max-[520px]:py-[1.1rem]"
              onClick={(event) => openProject(index, event.currentTarget)}
              data-reveal
              style={{ "--delay": `${index * 0.05}s` }}
              aria-haspopup="dialog"
              aria-label={`${project.title} - view project`}
            >
              <span className="flex min-w-0 flex-col gap-[0.65rem] max-[520px]:gap-0">
                <span className="block text-[clamp(1.55rem,3.6vw,3.15rem)] leading-none font-medium tracking-[-0.04em] text-balance [transition:transform_0.5s_var(--ease-brand),color_0.35s_var(--ease-brand)] group-hover:translate-x-1.25 group-hover:text-accent max-[520px]:text-[1.35rem] max-[520px]:tracking-[-0.03em]">
                  <WavyText
                    text={project.title}
                    hover
                    className="[--wave-amp:0.055em] [--wave-rot:1.8deg]"
                  />
                </span>

                <span className="font-script text-[1.3rem] leading-[1.1] tracking-[0.01em] text-ink-2 transition-colors duration-350 ease-brand group-hover:text-accent/75 max-[760px]:text-[1.05rem] max-[520px]:hidden">
                  {project.category}
                </span>
              </span>

              <span
                className="relative aspect-video w-full overflow-hidden bg-paper-2 max-[760px]:aspect-4/3 max-[520px]:aspect-square max-[520px]:w-18"
                aria-hidden="true"
              >
                {project.images?.[0] && (
                  <img
                    className="h-full w-full object-cover opacity-[0.82] contrast-[1.04] grayscale [transition:filter_0.55s_var(--ease-brand),opacity_0.55s_var(--ease-brand),transform_0.7s_var(--ease-brand)] group-hover:scale-[1.03] group-hover:opacity-100 group-hover:grayscale-0"
                    src={resolveAssetUrl(project.images[0])}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </span>

              <span
                className="text-ink-2 [transition:color_0.3s_var(--ease-brand),transform_0.45s_var(--ease-brand)] group-hover:translate-x-0.75 group-hover:-translate-y-0.75 group-hover:text-accent max-[760px]:w-3.5"
                aria-hidden="true"
              >
                <Arrow size={18} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeProject && nextProject && (
        <ProjectModal
          project={activeProject}
          index={activeIndex}
          total={projects.length}
          nextTitle={nextProject.title}
          onClose={closeProject}
          onNext={showNextProject}
          closing={closing}
        />
      )}
    </section>
  );
};

export default Projects;
