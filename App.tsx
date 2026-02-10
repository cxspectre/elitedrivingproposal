import React from 'react';
import { HashRouter as Router, Routes, Route, ScrollRestoration } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import EliteClub from './pages/EliteClub';
import Services from './pages/Services';

const ScrollToTop = () => {
  const { pathname } = React.useMemo(() => new URL(window.location.href), []);
  
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tarieven" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/elite-club" element={<EliteClub />} />
          <Route path="/rijlessen" element={<Services type="rijlessen" />} />
          <Route path="/spoed" element={<Services type="spoed" />} />
          <Route path="/theorie" element={<Services type="theorie" />} />
          <Route path="/2todrive" element={<Services type="2todrive" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
