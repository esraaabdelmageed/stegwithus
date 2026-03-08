import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from './components/Layout';
import Home from './pages/Home';
import Hide from './pages/Hide';
import Recover from './pages/Recover';
import Help from './pages/Help';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-navy-900 selection:bg-accent selection:text-navy-900">
        <Navbar />
        <main className="grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hide" element={<Hide />} />
            <Route path="/recover" element={<Recover />} />
            <Route path="/help" element={<Help />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
