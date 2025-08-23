import Header from "../../components/Header/Header";
import Hero from "../../components/Hero/Hero";
import About from "../../components/About/About";
import TechStack from "../../components/TechStack/TechStack";
import Projects from "../../components/Projects/Projects";
import Contact from "../../components/Contact/Contact";
import data from "../../data/data.json";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <Header />

      <main className="main">
        <Hero {...data.hero} />
        <About {...data.about} />
        <Projects projects={data.projects} />
        <TechStack tech={data.tech} />
        <Contact {...data.contact} />
      </main>
    </div>
  );
};

export default Home;
