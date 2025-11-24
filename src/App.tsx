import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Story from './components/Story';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Services />
      <Story />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
