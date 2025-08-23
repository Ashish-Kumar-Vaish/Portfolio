import "./TechStack.css";

const TechStack = ({ tech }) => {
  if (!tech) return null;

  return (
    <section id="tech" className="tech section">
      <div className="container">
        <h2 className="section-title slide-up">My Tech Stack</h2>
        <div className="tech-grid">
          {tech.map((skill, index) => (
            <div key={index} className="tech-item">
              <i
                className={`devicon-${skill.icon}-${
                  skill.style ? skill.style : "plain"
                } ${skill.notColored ? "" : "colored"}`}
              ></i>
              <span className="tech-name">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
