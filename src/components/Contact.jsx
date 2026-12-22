import Arrow from "./icons/Arrow";
import Hand from "./icons/Hand";
import WavyText from "./ui/WavyText";
import DelhiClock from "./ui/DelhiClock";

const Contact = ({ subtitle = "", email = "", socialLinks = {} }) => {
  const [prompt, ...rest] = subtitle.split("?");
  const emphasis = rest.join("?").trim();
  const socialEntries = Object.entries(socialLinks);

  return (
    <section
      id="contact"
      className="flex min-h-svh flex-col pt-(--section) pb-[clamp(24px,4vh,48px)] max-[759px]:pt-24 max-sm:pb-6"
      aria-label="Contact"
    >
      <div className="page-container flex flex-1 flex-col">
        <div className="flex flex-1 flex-col min-[900px]:flex-row min-[900px]:items-center min-[900px]:justify-between min-[900px]:gap-12">
          <p
            className="group max-w-[22ch] min-w-0 text-[clamp(2rem,5.2vw,4.4rem)] leading-[0.98] font-medium tracking-[-0.045em] text-balance"
            data-reveal
          >
            {prompt}
            {rest.length > 0 && "? "}
            {emphasis && (
              <span className="mt-[0.08em] flex items-center gap-[0.15em] font-script text-[1.18em] leading-[0.9] font-normal tracking-[-0.01em] text-accent">
                {emphasis}
                <Hand className="mt-[0.05em] h-[0.48em] w-[0.48em] flex-none origin-[50%_90%] transition-transform duration-350 ease-brand group-hover:-rotate-12" />
              </span>
            )}
          </p>

          <div
            className="my-auto flex-none py-6 min-[900px]:my-0 min-[900px]:py-0 min-[900px]:pr-2"
            data-reveal
          >
            <DelhiClock />
          </div>
        </div>

        <div className="min-[900px]:pt-[clamp(6rem,14vh,9rem)]">
          <a
            className="group/email flex items-end justify-between gap-4 border-b border-line-strong pt-2 pb-[clamp(1.2rem,2.4vh,1.75rem)] text-[clamp(1.25rem,5.9vw,5.75rem)] leading-none font-medium tracking-[-0.045em] transition-[color,border-color] duration-300 ease-brand hover:border-accent hover:text-accent max-sm:gap-[0.6rem] max-sm:pt-2 max-sm:pb-4"
            href={`mailto:${email}`}
            aria-label={`Email ${email}`}
            data-reveal
          >
            <WavyText
              className="wrap-anywhere [--wave-amp:0.045em] [--wave-rot:1.5deg]"
              text={email}
              hover
            />

            <Arrow
              className="mb-[0.12em] h-auto w-[clamp(18px,2.4vw,34px)] flex-none transition-transform duration-400 ease-brand group-hover/email:translate-x-1 group-hover/email:-translate-y-1"
              size={28}
            />
          </a>

          <nav
            className="flex flex-wrap items-baseline gap-x-6 gap-y-2 pt-4 max-sm:gap-x-4 max-sm:gap-y-[0.4rem] max-sm:pt-[0.9rem]"
            aria-label="Social"
            data-reveal
          >
            {socialEntries.map(([key, social]) => (
              <a
                key={key}
                className="inline-flex items-center gap-[0.35rem] font-script text-[clamp(1.35rem,1.6vw,1.5rem)] leading-none tracking-normal text-ink-2 underline decoration-line-strong decoration-wavy decoration-1 underline-offset-4 transition-[color,text-decoration-color] duration-250 ease-brand hover:text-accent hover:decoration-current"
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.label}
                <Arrow size={11} />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
};

export default Contact;
