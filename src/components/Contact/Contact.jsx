import { useState } from "react";
import "./Contact.css";

const Contact = ({ title, subtitle, email, location, socialLinks }) => {
  const [copySuccess, setCopySuccess] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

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

  const getGmailComposeUrl = (email) => {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;
  };

  const getGoogleMapsUrl = (location) => {
    return `https://www.google.com/maps/place/${encodeURIComponent(location)}`;
  };

  const handleCopyEmail = async () => {
    if (isButtonDisabled) return;

    try {
      await navigator.clipboard.writeText(email);
      setCopySuccess(true);
      setIsButtonDisabled(true);

      setTimeout(() => {
        setCopySuccess(false);
        setIsButtonDisabled(false);
      }, 1000);
    } catch (error) {
      console.error("Failed to copy email:", error);
    }
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <h2 className="section-title slide-up">{title}</h2>
        <p className="contact-subtitle">{subtitle}</p>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-item">
              <i className="fas fa-envelope"></i>

              <a
                href={getGmailComposeUrl(email)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {email}
              </a>

              <button
                className={`copy-button ${isButtonDisabled ? "disabled" : ""}`}
                onClick={handleCopyEmail}
                title={copySuccess ? "Copied!" : "Copy email to clipboard"}
                disabled={isButtonDisabled}
              >
                <i className={`fas ${copySuccess ? "fa-check" : "fa-copy"}`} />
                <span className="tooltip">
                  {copySuccess ? "Copied!" : "Copy"}
                </span>
              </button>
            </div>

            {location && (
              <div className="info-item">
                <i className="fas fa-map-marker-alt"></i>
                <a
                  href={getGoogleMapsUrl(location)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location-link"
                >
                  {location}
                </a>
              </div>
            )}
          </div>

          <div className="social-links">
            {Object.entries(socialLinks).map(([key, social]) => (
              <a
                key={key}
                href={social.url}
                className={`social-link ${key.toLowerCase()}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className={getSocialIcon(key)} />
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
