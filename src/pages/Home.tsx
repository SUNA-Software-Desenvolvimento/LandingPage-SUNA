import { Header } from '../sections/Header';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Services } from '../sections/Services';
import { Technologies } from '../sections/Technologies';
import { Projects } from '../sections/Projects';
import { Team } from '../sections/Team';
import { Process } from '../sections/Process';
import { Contact } from '../sections/Contact';
import { Footer } from '../sections/Footer';

export function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Services />
        <Technologies />
        <Projects />
        <Team />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
