import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Nova7 from './pages/Nova7';
import Mission from './pages/Mission';
import Impact from './pages/Impact';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Careers from './pages/Careers';
import Updates from './pages/Updates';
import Shop from './pages/Shop';
import Launches from './pages/Launches';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="background"></div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nova7" element={<Nova7 />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/updates" element={<Updates />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/launches" element={<Launches />} />
        <Route path="/privacy-policy" element={<div className="coming-soon">Coming soon...</div>} />
        <Route path="/suppliers" element={<div className="coming-soon">Coming soon...</div>} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
