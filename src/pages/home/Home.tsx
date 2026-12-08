import NavBar from "./Navbar";
import Header from "./Header";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Contacts from "./Contacts";
import Footer from "./Footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <Header />
      <main className="position-relative rounded-top-5" style={{ top: '-30px' }}>
        <div className="direction fs-1 position-relative">
            <a href="#about-me" className="arrow position-absolute position-absolute start-50 translate-middle mt-1">
                <i className="fa-solid fa-chevron-up"></i>
            </a>
        </div>

        <About />
        <Skills />
        <Projects />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}