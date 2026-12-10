import { Header, Footer, BackToTop } from "@/components/Chrome";
import Hero from "@/components/Hero";
import { About, Experience, Projects, Education, Contact } from "@/components/Sections";

export default function Page() {
  return (
    <>
      <Header />
      <main id="home">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
