import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import EventsHandled from './components/EventsHandled';
import Gallery from './components/Gallery';
import Gathering from './components/Gathering';
import BoothProduction from './components/BoothProduction';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import GalleryPage from './pages/GalleryPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

const Home = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <About />
      <EventsHandled />
      <Gallery />
      <Gathering />
      <BoothProduction />
    </main>
    <Footer />
    <FloatingWhatsApp />
  </>
);

const App = () => {
  return (
    <Router>
      <div className="font-sans bg-white text-neutral-900">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
