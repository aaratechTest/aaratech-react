import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import HomePage from "./pages/HomePage/HomePage";
import ServicesPage from "./pages/ServicesPage/ServicesPage";
import ContactPage from "./pages/ContactPage/ContactPage";
import CareerPage from "./pages/CareerPage/CareerPage";
import AboutPage from "./pages/AboutPage/AboutPage";
import IndustriesPage from "./pages/IndustriesPage/IndustriesPage";
import LendingSolutionsPage from "./pages/LendingSolutions/LendingSolutions";
import LeasingPage from "./pages/Leasing/LeasingPage";
import SDBManagementPage from "./pages/SdbManagement/SdbManagement";
import MobileWalletPage from "./pages/MobileWallet/MobileWalletPage";
import AssemblerCobolPage from "./pages/AssemblerCobolt/AssemblerCoboltPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/lending-solutions" element={<LendingSolutionsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/career" element={<CareerPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/leasing" element={<LeasingPage />} />
        <Route path="/sdb-management" element={<SDBManagementPage />} />
        <Route path="/mobile-wallet" element={<MobileWalletPage />} />
        <Route path="/assembler-cobol" element={<AssemblerCobolPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
