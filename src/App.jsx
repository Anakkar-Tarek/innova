import Nav from "./components/Nav";
import Hero from "./components/Hero";
import SectionIntro from "./components/SectionIntro";
import RoyalQuote from "./components/RoyalQuote";
import Context from "./components/Context";
import Goals from "./components/Goals";
import Program from "./components/Program";
import Spain from "./components/Spain";
import Association from "./components/Association";
import Letter from "./components/Letter";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <section id="hero">
          <Hero />
        </section>
        <section id="intro">
          <SectionIntro />
        </section>
        <RoyalQuote />
        <section id="context">
          <Context />
        </section>
        <section id="goals">
          <Goals />
        </section>
        <section id="program">
          <Program />
        </section>
        <section id="spain">
          <Spain />
        </section>
        <section id="association">
          <Association />
        </section>
        <Letter />
        <Footer />
      </main>
    </>
  );
}
