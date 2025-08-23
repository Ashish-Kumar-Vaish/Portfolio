import "./About.css";

const About = ({ bio, experience, education }) => {
  if (!bio) return null;

  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title slide-up">About Me</h2>

        <div className="about-content">
          <div className="about-text">
            <div className="about-description">
              <p>{bio}</p>
            </div>

            {experience.length > 0 && (
              <div className="experience-section">
                <h3>Experience</h3>

                {experience.map((exp, index) => (
                  <div key={index} className="experience-item">
                    <div className="experience-header">
                      <h4>{exp.title}</h4>
                      <span className="period">{exp.period}</span>
                    </div>

                    <p className="company">{exp.company}</p>
                    <p className="description">{exp.description}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="education-section">
              <h3>Education</h3>

              {education.map((edu, index) => (
                <div key={index} className="education-item">
                  <div className="education-header">
                    <h4>{edu.degree}</h4>
                    <span className="year">{edu.year}</span>
                  </div>

                  <p className="institution">{edu.institution}</p>
                  <p className="description">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="about-image">
            <div className="profile-placeholder"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
