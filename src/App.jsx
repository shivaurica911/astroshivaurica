import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import './App.css';
import Home from './pages/Home';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Product from './components/Product';
import About from './pages/About';
import Blog from './pages/Blog';
import Consultation from './pages/Consultation';
import VoiceNotes from './pages/VoiceNotes';
import Numerology from './pages/Numerology';
import Couple from './pages/Couple';
import Question from './pages/Question';
import NumerologyCon from './pages/NumerologyCon';
import Solution from './pages/Solution';



function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/products" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/consultation" element={<Consultation />} />
          <Route path="/voicenotes" element={<VoiceNotes />} />
          <Route path="/numerology" element={<Numerology />} />
          <Route path="/couple" element={<Couple />} />
          <Route path="/question" element={<Question />} />
          <Route path="/numerologycon" element={<NumerologyCon />} />
          <Route path="/solution" element={<Solution />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
