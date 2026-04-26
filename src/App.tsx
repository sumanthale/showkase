import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import Team from "./components/Team";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Clients from "./components/ui/Clients";

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Gallery />
      <div style={{ width: "100%", height: "100vh", padding: "2rem 0" }}>
        <Clients
          fit={0.8}
          minRadius={800}
          maxVerticalRotationDeg={0}
          segments={32}
          dragDampening={2}
          grayscale={false}
        />
      </div>
      <Services />
      <Story />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
