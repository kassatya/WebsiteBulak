import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import UMKMDirectory from './components/UMKMDirectory';
import Articles from './components/Articles';
import EmergencyContacts from './components/EmergencyContacts';
import MapSection from './components/MapSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <UMKMDirectory />
        <Articles />
        <EmergencyContacts />
        <MapSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
