import { useCallback, useRef, useState } from "react";
import Arrow from "./icons/Arrow";
import Close from "./icons/Close";
import WavyText from "./ui/WavyText";
import useDialogA11y from "../hooks/useDialogA11y";
import resolveAssetUrl from "../utils/assetUrl";

const pad = (value) => String(value).padStart(2, "0");

const ProjectModal = ({
  project,
  index,
  total,
  nextTitle,
  onClose,
  onNext,
  closing = false,
}) => {
  const [activeImage, setActiveImage] = useState(0);
  const modalRef = useRef(null);
  const scrollRef = useRef(null);
  const closeButtonRef = useRef(null);

  const images = project.images || [];
  const imageCount = images.length;

  const showPreviousImage = useCallback(() => {
    if (imageCount < 2) {
      return;
    }

    setActiveImage((current) => (current - 1 + imageCount) % imageCount);
  }, [imageCount]);

  const showNextImage = useCallback(() => {
    if (imageCount < 2) {
      return;
    }

    setActiveImage((current) => (current + 1) % imageCount);
  }, [imageCount]);

  const handleNextProject = useCallback(() => {
    setActiveImage(0);
    scrollRef.current?.scrollTo({ top: 0 });
    onNext();
  }, [onNext]);

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "ArrowRight") {
        showNextImage();
      } else if (event.key === "ArrowLeft") {
        showPreviousImage();
      }
    },
    [showNextImage, showPreviousImage],
  );

  useDialogA11y({
    isOpen: true,
    containerRef: modalRef,
    initialFocusRef: closeButtonRef,
    onClose,
    onKeyDown: handleKeyDown,
  });

  const paragraphs = project.description
    ? project.description.split(/\n{2,}/)
    : [];

  return (
    <div
      className={`fixed inset-0 z-200 flex flex-col bg-ink text-paper-2 ${
        closing ? "pointer-events-none animate-sheet-out" : "animate-sheet-in"
      }`}
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-sheet-title"
    >
      <header className="flex-none border-b border-paper-2/18">
        <div className="page-container flex h-16 items-center justify-between max-sm:h-14">
          <span className="font-script text-[1.8rem] leading-[0.85] font-normal tracking-normal text-paper-2">
            {pad(index + 1)} / {pad(total)}
          </span>

          <button
            type="button"
            className="mono inline-flex items-center gap-2 rounded-full bg-paper-2 px-3.5 py-2 text-ink transition-colors duration-250 ease-brand hover:bg-paper"
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close project"
          >
            Close
            <Close size={12} />
          </button>
        </div>
      </header>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto overscroll-contain"
      >
        <div className="page-container pt-[clamp(2.5rem,6vw,5rem)] pb-[clamp(3rem,6vw,5rem)] max-sm:pt-8 max-sm:pb-12">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <div>
              <p className="mono mb-[clamp(0.75rem,1.5vw,1.25rem)] font-bold text-paper-2/70">
                {project.category}
              </p>

              <h2
                className="text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.045em] text-paper"
                id="project-sheet-title"
              >
                {project.title}
              </h2>
            </div>

            {(project.links?.live || project.links?.github) && (
              <div className="flex flex-none items-center gap-6 pb-[0.35rem]">
                {project.links?.live && (
                  <a
                    className="group/link mono inline-flex w-fit flex-none items-center gap-[0.45rem] text-paper-2 transition-colors duration-250 ease-brand hover:text-accent-pale"
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live
                    <Arrow
                      className="flex-none transition-transform duration-350 ease-brand group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      size={12}
                    />
                  </a>
                )}

                {project.links?.github && (
                  <a
                    className="group/link mono inline-flex w-fit flex-none items-center gap-[0.45rem] text-paper-2 transition-colors duration-250 ease-brand hover:text-accent-pale"
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source
                    <Arrow
                      className="flex-none transition-transform duration-350 ease-brand group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      size={12}
                    />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="mt-[clamp(2rem,4vw,3.5rem)] grid grid-cols-[minmax(0,1.55fr)_minmax(15rem,0.75fr)] items-start gap-[clamp(2rem,5vw,5rem)] max-[900px]:grid-cols-1">
            <div>
              {imageCount > 0 && (
                <div className="relative grid aspect-16/10 max-h-[68vh] place-items-center overflow-hidden bg-paper/8 max-[900px]:max-h-none max-sm:aspect-4/3">
                  <img
                    className="h-full w-full animate-gallery-in object-contain"
                    key={`${project.id}-${activeImage}`}
                    src={resolveAssetUrl(images[activeImage])}
                    alt={`${project.title} — screenshot ${activeImage + 1}`}
                    decoding="async"
                  />

                  {imageCount > 1 && (
                    <>
                      <button
                        type="button"
                        className="absolute top-1/2 left-3.5 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-paper-2/25 bg-ink/85 text-paper-2 transition-[background-color,color] duration-250 ease-brand hover:bg-paper-2 hover:text-ink max-sm:h-8.5 max-sm:w-8.5"
                        onClick={showPreviousImage}
                        aria-label="Previous screenshot"
                      >
                        <Arrow direction="left" size={16} />
                      </button>

                      <button
                        type="button"
                        className="absolute top-1/2 right-3.5 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-paper-2/25 bg-ink/85 text-paper-2 transition-[background-color,color] duration-250 ease-brand hover:bg-paper-2 hover:text-ink max-sm:h-8.5 max-sm:w-8.5"
                        onClick={showNextImage}
                        aria-label="Next screenshot"
                      >
                        <Arrow direction="right" size={16} />
                      </button>
                    </>
                  )}

                  <span className="mono absolute bottom-3 left-3.5 bg-ink/85 px-2 py-[0.3rem] text-paper-2">
                    {pad(activeImage + 1)} / {pad(imageCount)}
                  </span>
                </div>
              )}

              {imageCount > 1 && (
                <div
                  className="mt-2.5 flex flex-wrap gap-2"
                  aria-label="Project screenshots"
                >
                  {images.map((image, thumbIndex) => (
                    <button
                      key={image}
                      type="button"
                      className={`aspect-16/10 w-[clamp(56px,7vw,86px)] overflow-hidden border bg-paper/8 transition-[opacity,border-color] duration-250 ease-brand hover:opacity-100 ${
                        thumbIndex === activeImage
                          ? "border-paper-2 opacity-100"
                          : "border-transparent opacity-40"
                      }`}
                      onClick={() => setActiveImage(thumbIndex)}
                      aria-label={`View screenshot ${thumbIndex + 1}`}
                      aria-pressed={thumbIndex === activeImage}
                    >
                      <img
                        className="h-full w-full object-cover"
                        src={resolveAssetUrl(image)}
                        alt=""
                        decoding="async"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <aside className="flex flex-col gap-[clamp(1.75rem,3vw,2.75rem)] max-[900px]:gap-7">
              <div className="flex flex-col gap-3 text-[clamp(0.95rem,1.1vw,1.05rem)] leading-[1.55] text-paper-2/75 max-[900px]:max-w-[60ch] [&>p:first-child]:text-paper">
                {paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={`${project.id}-p-${paragraphIndex}`}>{paragraph}</p>
                ))}
              </div>

              <div className="border-t border-paper-2/18 pt-[0.85rem]">
                <h3 className="mono mb-[0.6rem] font-bold text-paper-2/65">
                  Stack
                </h3>

                <ul className="flex flex-wrap gap-x-[0.35rem] gap-y-[0.4rem] text-[0.95rem] text-paper-2">
                  {project.technologies?.map((technology) => (
                    <li
                      key={technology}
                      className="after:ml-[0.35rem] after:text-paper-2/35 after:content-[','] last:after:hidden"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          <div className="mt-[clamp(3rem,7vw,6rem)] flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4 border-t border-paper-2/18 pt-[1.4rem] text-paper-2/70 max-sm:mt-12">
            <span className="mono font-bold">Next</span>

            <button
              type="button"
              className="group/next inline-flex items-center gap-4 text-right text-[clamp(1.25rem,2.6vw,2rem)] leading-[1.1] font-medium tracking-[-0.03em] text-paper transition-colors duration-250 ease-brand hover:text-accent-pale max-sm:text-[1.2rem]"
              onClick={handleNextProject}
              aria-label={`Next project: ${nextTitle}`}
            >
              <WavyText
                text={nextTitle}
                hover
                className="[--wave-amp:0.055em] [--wave-rot:1.8deg]"
              />

              <Arrow
                className="flex-none transition-transform duration-350 ease-brand group-hover/next:translate-x-0.75 group-hover/next:-translate-y-0.75"
                size={20}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
