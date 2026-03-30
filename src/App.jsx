import React from 'react';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import ServiceDetails from './pages/ServicesDetails.jsx';
import Men from './pages/Men';
import Women from './pages/Women'
import Navbar from './pages/components/Navbar.jsx';

import Nav from './pages/components/Nav2.jsx';
import Footer from './pages/components/Footer';
import { Routes, Route } from 'react-router-dom';

const App = () => {
  return (
    <>

      <Navbar />
      <Nav/>

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/contact" element={<Contact />} />
<Route path="/services" element={<Services />}>
  <Route path="services/:destination" element={<ServiceDetails />} />
  <Route path="men" element={<Men />} />
  <Route path="women" element={<Women />} />
</Route>

    
</Routes>
      <Footer />
    </>
    
  );

}

export default App;
