import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EnquiryModal from "./components/EnquiryModal";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import { Toaster } from "./components/ui/sonner";

function App() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const handleEnquireClick = () => {
    setIsEnquiryOpen(true);
  };

  return (
    <div className="App">
      <BrowserRouter>
        <Navbar onEnquireClick={handleEnquireClick} />
        <Routes>
          <Route path="/" element={<Home onEnquireClick={handleEnquireClick} />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services onEnquireClick={handleEnquireClick} />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
        <EnquiryModal isOpen={isEnquiryOpen} onClose={() => setIsEnquiryOpen(false)} />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
