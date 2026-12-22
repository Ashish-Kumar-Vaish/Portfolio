const About = ({
  bio = "",
  focus = "",
  experience = [],
  education = [],
  location = "",
  availability = "",
}) => {
  const primaryEducation = education[0];

  const facts = [
    { label: "Based", value: location },
    { label: "Focus", value: focus },
    experience.length > 0
      ? {
          label: "Experience",
          value: (
            <div className="space-y-4">
              {experience.map((item) => (
                <div key={`${item.company}-${item.period}`}>
                  <p className="font-medium text-ink">{item.role}</p>

                  <p className="mt-[0.15rem] text-[0.9rem] text-ink-2">
                    {item.company} &middot; {item.period}
                  </p>

                  {item.description && (
                    <p className="mt-2 text-[0.95rem] leading-[1.55] text-ink-2">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ),
        }
      : null,
    primaryEducation
      ? {
          label: "Education",
          value: (
            <>
              {primaryEducation.degree}
              <span className="mt-[0.15rem] block text-[0.9rem] text-ink-2">
                {primaryEducation.institution} &middot; {primaryEducation.year}
              </span>
            </>
          ),
        }
      : null,
    {
      label: "Status",
      value: (
        <>
          <span
            className="status-dot mt-[0.15rem] flex-none"
            aria-hidden="true"
          />
          {availability}
        </>
      ),
      isRow: true,
    },
  ].filter(Boolean);

  return (
    <section
      id="about"
      className="section-pad flex min-h-svh flex-col justify-center max-[759px]:pt-24"
      aria-label="About"
    >
      <div className="page-container">
        <p
          className="script-note mb-[clamp(0.85rem,1.7vw,1.35rem)]"
          data-reveal
        >
          {bio}
        </p>

        <dl data-reveal>
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="grid grid-cols-[10rem_minmax(0,1fr)] gap-[clamp(1rem,3vw,3rem)] border-t border-line py-[clamp(1rem,2.2vw,1.5rem)] last:border-b max-sm:grid-cols-1 max-sm:gap-2 max-sm:py-4"
            >
              <dt className="mono self-start pt-[0.35rem] text-ink-2 max-sm:pt-0">
                {fact.label}
              </dt>

              <dd
                className={`text-[clamp(1.05rem,1.5vw,1.35rem)] leading-normal tracking-[-0.015em] max-sm:text-base max-sm:leading-[1.6] ${
                  fact.isRow ? "flex items-center gap-2" : ""
                }`}
              >
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default About;
