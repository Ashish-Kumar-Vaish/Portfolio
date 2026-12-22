const CATEGORIES = [
  { key: "languages", label: "Languages" },
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "databases", label: "Databases & ORMs" },
  { key: "data", label: "Data & ML" },
  { key: "tools", label: "Tools" },
];

const SHOW_ICONS = true;

const getDeviconClass = (item) => {
  const style = item.style || "plain";
  const colorClass = item.notColored ? "" : "colored";

  return `devicon-${item.icon}-${style} ${colorClass}`.trim();
};

const TechStack = ({ tech = [] }) => {
  const groups = CATEGORIES.map((category) => ({
    ...category,
    items: tech.filter((item) => item.category === category.key),
  })).filter((group) => group.items.length > 0);

  return (
    <section
      id="tech"
      className="section-pad flex min-h-svh flex-col justify-center max-[759px]:pt-24"
      aria-label="Stack"
    >
      <div className="page-container">
        <p
          className="script-note mb-[clamp(0.85rem,1.7vw,1.35rem)] max-w-[26ch]"
          data-reveal
        >
          What I build with.
        </p>

        <div>
          {groups.map((group, groupIndex) => (
            <div
              className="grid grid-cols-[10rem_minmax(0,1fr)] gap-[clamp(1rem,3vw,3rem)] border-t border-line py-[clamp(1rem,2.2vw,1.5rem)] last:border-b max-sm:grid-cols-1 max-sm:gap-2 max-sm:py-4"
              key={group.key}
              data-reveal
              style={{ "--delay": `${groupIndex * 0.05}s` }}
            >
              <h3 className="mono pt-[0.35rem] text-ink-2 max-sm:pt-0">
                {group.label}
              </h3>

              <ul
                className={`flex max-w-[72ch] flex-wrap text-[clamp(1.05rem,1.5vw,1.35rem)] leading-normal tracking-[-0.015em] max-sm:text-base max-sm:leading-[1.6] ${
                  SHOW_ICONS
                    ? "gap-x-8 gap-y-4 max-sm:gap-x-5 max-sm:gap-y-3"
                    : ""
                }`}
              >
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className={
                      SHOW_ICONS
                        ? "group/tech inline-flex cursor-default items-center gap-2"
                        : "inline after:mx-[0.4rem] after:text-line-strong after:content-['/'] last:after:hidden"
                    }
                  >
                    {SHOW_ICONS && item.icon && (
                      <i
                        className={`${getDeviconClass(item)} text-[1.15em] leading-none text-ink opacity-80 grayscale transition-[filter,opacity] duration-300 ease-brand group-hover/tech:opacity-100 group-hover/tech:grayscale-0`}
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
