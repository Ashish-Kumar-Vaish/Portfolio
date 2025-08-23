import React, { useState, useEffect, useRef } from "react";
import "./Header.css";

const Header = () => {
  const [activeSection, setActiveSection] = useState("home");
  const isManualClick = useRef(false);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "-40% 0px -40% 0px",
      threshold: [0],
    };

    const handleIntersect = (entries) => {
      if (isManualClick.current) {
        return;
      }

      const visibleEntries = entries.filter((entry) => entry.isIntersecting);

      if (visibleEntries.length > 0) {
        setActiveSection(visibleEntries[0].target.id);
      }
    };

    const observer = new IntersectionObserver(handleIntersect, options);

    const sections = ["home", "about", "projects", "tech", "contact"];
    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  const handleSectionClick = (section) => {
    isManualClick.current = true;
    setActiveSection(section);
    const element = document.getElementById(section);

    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      setTimeout(() => {
        isManualClick.current = false;
      }, 1500);
    }
  };

  return (
    <header className="header">
      <nav className="nav-menu">
        {["home", "about", "projects", "tech", "contact"].map((section) => (
          <a
            key={section}
            className={`nav-item ${activeSection === section ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              handleSectionClick(section);
            }}
          >
            {section.charAt(0).toUpperCase() + section.slice(1)}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Header;
