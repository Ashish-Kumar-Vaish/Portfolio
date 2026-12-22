import Arrow from "./icons/Arrow";
import CursorWord from "./ui/CursorWord";

const Hero = ({
  name = "",
  title = "",
  subtitle = "",
  location = "",
  cta = [],
}) => {
  const nameParts = name.trim().split(/\s+/).filter(Boolean);
  const displayParts = nameParts.length ? nameParts : [name];
  const lines = displayParts.map((part, index) =>
    index === displayParts.length - 1 ? `${part}.` : part,
  );

  return (
    <section id="home" className="relative flex min-h-svh overflow-hidden">
      <div className="page-container relative z-1 flex flex-1 flex-col pt-[clamp(38px,5.5vh,58px)] pb-[clamp(18px,2.4vh,28px)] max-[759px]:pt-[clamp(84px,11vh,104px)] max-sm:pt-24 max-sm:pb-5">
        <div className="mono flex items-baseline justify-between gap-8 font-bold text-ink-2">
          <span>{title}</span>

          <span className="shrink-0 whitespace-nowrap">{location}</span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-[clamp(1.75rem,4vh,3rem)] pt-[clamp(3rem,7vh,6rem)] pb-[clamp(1.5rem,4vh,3rem)] text-center max-sm:gap-9 max-sm:pt-14 max-sm:pb-11">
          <h1
            className="flex w-full justify-center text-[clamp(4.1rem,min(13.5vw,18.5svh),11rem)] leading-[0.7] font-medium tracking-[-0.06em]"
            aria-label={name}
          >
            <CursorWord
              lines={lines}
              className="[--wave-rot:1.5deg]"
              lineClassName="animate-hero-line [animation-delay:calc(var(--line-index,0)*0.1s+0.1s)] will-change-[transform,opacity]"
            />
          </h1>

          <aside className="flex w-[min(100%,28rem)] animate-hero-fade flex-col items-center gap-[clamp(1.5rem,3vw,2.5rem)] border-t border-line pt-[0.9rem] pb-[0.35rem]">
            <p className="max-w-[34ch] font-script text-[clamp(1.5rem,2vw,1.85rem)] leading-[1.1] tracking-normal">
              {subtitle}
            </p>

            <div className="flex flex-wrap justify-center gap-x-5 gap-y-3">
              {cta.map((item) => (
                <a
                  key={item.text}
                  className="group/link mono inline-flex w-fit items-center gap-[0.45rem] text-ink-2 transition-colors duration-300 ease-brand hover:text-accent"
                  href={`#${item.link}`}
                >
                  {item.text}
                  <Arrow
                    className="flex-none transition-transform duration-350 ease-brand group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    size={12}
                  />
                </a>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Hero;
