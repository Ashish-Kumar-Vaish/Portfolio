import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Contact from "./components/Contact";
import useScrollReveal from "./hooks/useScrollReveal";
import data from "./data/portfolio.json";

const App = () => {
  useScrollReveal();

  const githubUrl = data.contact.socialLinks?.github?.url;

  return (
    <div className="min-h-screen min-[760px]:pl-[calc(var(--gutter)+var(--nav-width))]">
      <Header
        email={data.contact.email}
        socialLinks={data.contact.socialLinks}
      />

      <main className="block">
        <Hero {...data.hero} />
        <Projects projects={data.projects} githubUrl={githubUrl} />
        <About
          {...data.about}
          location={data.hero.location}
          availability={data.hero.availability}
        />
        <TechStack tech={data.tech} />
        <Contact {...data.contact} />
      </main>
    </div>
  );
};

export default App;
