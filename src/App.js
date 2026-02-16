import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Presentation from "./pages/Presentation";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Produits from "./pages/Produits"; // ← ton composant Produits
import Login from "./pages/Login";
import Signup from "./pages/Signup";


function App() {
  return (
    <Router>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/presentation" element={<Presentation />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/produits" element={<Produits />} /> {/* ← route du logo */}
        <Route path="/login" element={<Login />} />      {/* ← Rapport */}
        <Route path="/signup" element={<Signup />} />    {/* ← Inscription */}
      </Routes>
      
      <Footer />
    </Router>
  );
}

export default App;
