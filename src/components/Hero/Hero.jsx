import "./Hero.css";

const Hero = ({ name, title, subtitle, cta, socialLinks }) => {
  const getSocialIcon = (platform) => {
    switch (platform.toLowerCase()) {
      case "github":
        return "fab fa-github";
      case "linkedin":
        return "fab fa-linkedin-in";
      case "twitter":
        return "fab fa-twitter";
      case "medium":
        return "fab fa-medium";
      default:
        return "fas fa-link";
    }
  };

  const handleSectionClick = (section) => {
    const element = document.getElementById(section);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="hero section">
      <div className="container">
        <div className="hero-content fade-in">
          <span className="hero-greeting">
            Hi, I'm <span className="word-highlight">{name}</span>
          </span>

          <h1 className="hero-title">A {title}</h1>

          <h2 className="hero-subtitle">{subtitle}</h2>

          <div className="hero-social-links">
            {Object.entries(socialLinks).map(([key, social]) => (
              <a
                key={key}
                href={social.url}
                className={`social-link ${key.toLowerCase()}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <i className={getSocialIcon(key)} />
                <span>{key}</span>
              </a>
            ))}
          </div>

          <div className="hero-cta">
            {cta.map((btn, index) => (
              <button
                key={index}
                onClick={() => handleSectionClick(btn.link)}
                className={`btn ${btn.style}`}
              >
                {btn.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
