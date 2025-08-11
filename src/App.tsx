import Footer from "./components/footer";
import CaseStudies from "./components/landing/case-studies";
import Contact from "./components/landing/contact";
import Hero from "./components/landing/hero";
import Services from "./components/landing/services";
import Team from "./components/landing/team";
import Testimonials from "./components/landing/testimonials";
import WorkingProcess from "./components/landing/working-process";

function App() {
  return (
    <main className="container space-y-2">
      <Hero />
      <Services />
      <CaseStudies />
      <WorkingProcess />
      <Team />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
