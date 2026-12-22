import { useEffect } from "react";

const useScrollReveal = (selector = "[data-reveal]") => {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(selector));

    if (!elements.length) {
      return undefined;
    }

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-revealed"));

      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-revealed", entry.isIntersecting);
        });
      },
      { rootMargin: "10% 0px 10% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [selector]);
};

export default useScrollReveal;
