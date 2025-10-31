import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import { Toaster } from "./components/ui/sonner";
import Home from "./pages/Home";
import Profil from "./pages/Profil";
import Kepengurusan from "./pages/Kepengurusan";
import BankMateri from "./pages/BankMateri";
import FGCabang from "./pages/FGCabang";
import DutaGenRe from "./pages/DutaGenRe";
import PIKR from "./pages/PIKR";
import PIKRDetail from "./pages/PIKRDetail";
import Impact from "./pages/Impact";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profil" element={<Profil />} />
          <Route path="/kepengurusan" element={<Kepengurusan />} />
          <Route path="/bank-materi" element={<BankMateri />} />
          <Route path="/fg-cabang" element={<FGCabang />} />
          <Route path="/duta-genre" element={<DutaGenRe />} />
          <Route path="/pik-r" element={<PIKR />} />
          <Route path="/pik-r/:slug" element={<PIKRDetail />} />
          <Route path="/impact" element={<Impact />} />
        </Routes>
        <Footer />
        <BackToTop />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
