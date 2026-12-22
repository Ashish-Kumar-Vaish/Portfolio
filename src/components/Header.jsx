import { useCallback, useEffect, useRef, useState } from "react";
import Arrow from "./icons/Arrow";
import Close from "./icons/Close";
import Plus from "./icons/Plus";
import useDialogA11y from "../hooks/useDialogA11y";
import WavyText from "./ui/WavyText";

const NAV_ITEMS = [
  { id: "projects", label: "Work" },
  { id: "about", label: "About" },
  { id: "tech", label: "Stack" },
  { id: "contact", label: "Contact" },
];

const SECTION_IDS = ["home", ...NAV_ITEMS.map((item) => item.id)];
const ACTIVE_LINE_RATIO = 0.35;
const MENU_FOCUS_DELAY_MS = 120;
const MENU_SCROLL_DELAY_MS = 120;

const Header = ({ email = "", socialLinks = {} }) => {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const activeSectionRef = useRef("home");

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter(Boolean);

    if (!sections.length) {
      return undefined;
    }

    const updateActiveSection = () => {
      const line = window.innerHeight * ACTIVE_LINE_RATIO;
      let current = "home";

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= line) {
          current = section.id;
        }
      });

      if (current !== activeSectionRef.current) {
        activeSectionRef.current = current;
        setActiveSection(current);
      }
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useDialogA11y({
    isOpen: menuOpen,
    containerRef: menuRef,
    initialFocusRef: closeButtonRef,
    restoreFocusRef: menuButtonRef,
    onClose: closeMenu,
    initialFocusDelay: MENU_FOCUS_DELAY_MS,
  });

  const handleMenuNavigate = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }, MENU_SCROLL_DELAY_MS);
  };

  const socialEntries = Object.entries(socialLinks);

  return (
    <>
      <header className="pointer-events-none fixed top-0 bottom-0 left-(--gutter) z-90 flex w-(--nav-width) flex-col items-start justify-center py-[clamp(22px,3.2vh,34px)] max-[759px]:hidden">
        <nav
          className="flex flex-col gap-[clamp(0.95rem,1.9vh,1.35rem)]"
          aria-label="Primary"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`pointer-events-auto inline-block font-mono text-[0.8125rem] font-bold tracking-[0.08em] uppercase transition-[opacity,transform] duration-300 ease-brand hover:translate-x-0.5 ${
                  active
                    ? "text-accent opacity-100 hover:opacity-100"
                    : "text-ink opacity-[0.62] hover:opacity-[0.85]"
                }`}
                aria-label={item.label}
                aria-current={active ? "location" : undefined}
              >
                <WavyText
                  text={item.label}
                  wave={active}
                  className={
                    active
                      ? "[--wave-amp:0.16em] [--wave-duration:4.2s] [--wave-rot:2.4deg]"
                      : ""
                  }
                />
              </a>
            );
          })}
        </nav>
      </header>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-100 hidden items-center justify-between px-(--gutter) pt-[clamp(14px,2.4vh,22px)] max-[759px]:flex max-[480px]:pt-3.5">
        <a
          className="pointer-events-auto ml-[-0.7rem] inline-flex items-center rounded-full bg-ink px-[0.7rem] py-2 font-script text-[1.8rem] leading-[0.85] font-normal tracking-normal text-paper-2 transition-colors duration-250 ease-brand hover:text-paper max-[480px]:text-[1.75rem]"
          href="#home"
          aria-label="Ashish Kumar Vaish — back to top"
        >
          <span aria-hidden="true">Ashish</span>
        </a>

        <button
          type="button"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-ink px-[0.85rem] py-[0.55rem] font-mono text-[0.625rem] tracking-[0.09em] text-paper-2 uppercase transition-colors duration-250 ease-brand hover:text-paper max-[480px]:text-[0.6rem]"
          ref={menuButtonRef}
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
        >
          Menu
          <Plus size={12} />
        </button>
      </header>

      <div
        ref={menuRef}
        id="site-menu"
        className={`fixed inset-0 z-150 flex flex-col bg-ink py-6 transition-[clip-path,visibility] duration-650 ease-brand max-[480px]:py-4.5 ${
          menuOpen
            ? "visible [clip-path:inset(0_0_0_0)]"
            : "invisible [clip-path:inset(0_0_100%_0)]"
        }`}
        role="dialog"
        aria-modal={menuOpen ? "true" : undefined}
        aria-label="Site menu"
        aria-hidden={!menuOpen}
      >
        <div className="page-container flex h-7 items-center justify-between">
          <span
            className="inline-flex items-center font-script text-[1.8rem] leading-[0.85] font-normal tracking-normal text-paper-2"
            aria-hidden="true"
          >
            Ashish
          </span>

          <button
            type="button"
            className="mono inline-flex items-center gap-2 py-2 tracking-[0.08em] text-paper-2 transition-colors duration-250 ease-brand hover:text-paper"
            ref={closeButtonRef}
            onClick={closeMenu}
          >
            Close
            <Close size={12} />
          </button>
        </div>

        <nav
          className="page-container flex flex-1 flex-col justify-center py-10"
          aria-label="Mobile"
        >
          {NAV_ITEMS.map((item, index) => {
            const active = activeSection === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`group/link flex items-center justify-between gap-6 py-[clamp(0.85rem,2.4vh,1.4rem)] text-[clamp(2.5rem,10vw,5rem)] leading-none font-medium tracking-[-0.045em] [transition:opacity_0.5s_var(--ease-brand)_calc(var(--i)*0.05s+0.12s),transform_0.5s_var(--ease-brand)_calc(var(--i)*0.05s+0.12s),color_0.3s_var(--ease-brand)_calc(var(--i)*0.05s+0.12s)] hover:text-accent-soft ${
                  active ? "text-accent-soft" : "text-paper-2"
                } ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-4.5 opacity-0"}`}
                style={{ "--i": index }}
                aria-label={item.label}
                aria-current={active ? "location" : undefined}
                onClick={(event) => handleMenuNavigate(event, item.id)}
              >
                <span>
                  <WavyText
                    text={item.label}
                    wave={active}
                    className={
                      active
                        ? "[--wave-amp:0.08em] [--wave-duration:5s] [--wave-rot:1.8deg]"
                        : ""
                    }
                  />
                </span>

                <span
                  className="transition-transform duration-350 ease-brand group-hover/link:translate-x-0.75 group-hover/link:-translate-y-0.75"
                  aria-hidden="true"
                >
                  <Arrow size={22} />
                </span>
              </a>
            );
          })}
        </nav>

        <div className="page-container flex flex-col gap-4 pt-5 text-paper-2">
          <a
            className="w-full font-display text-[clamp(1.4rem,1.7vw,1.6rem)] tracking-[-0.01em] text-paper normal-case"
            href={`mailto:${email}`}
          >
            {email}
          </a>

          <div className="flex flex-wrap gap-x-[1.4rem] gap-y-[0.6rem]">
            {socialEntries.map(([key, social]) => (
              <a
                key={key}
                className="inline-flex items-center gap-[0.35rem] font-script text-[clamp(1.35rem,1.6vw,1.5rem)] leading-none tracking-normal underline decoration-paper-2 decoration-wavy decoration-1 underline-offset-4 transition-[color,text-decoration-color] duration-250 ease-brand hover:text-accent-soft hover:decoration-current"
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.label}
                <Arrow size={11} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
