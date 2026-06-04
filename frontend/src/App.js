import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";

// Pages
import Home from "@/pages/Home";
import AboutUs from "@/pages/AboutUs";
import Visa from "@/pages/Visa";
import Contact from "@/pages/Contact";
import Himachal from "@/pages/Himachal";
import Leh from "@/pages/Leh";
import Spiti from "@/pages/Spiti";
import Kashmir from "@/pages/Kashmir";
import Rajasthan from "@/pages/Rajasthan";
import Kerala from "@/pages/Kerala";
import Goa from "@/pages/Goa";
import Uttrakhand from "@/pages/Uttrakhand";
import PackageDetails from "@/pages/PackageDetails";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/visa" element={<Visa />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/himachal" element={<Himachal />} />
          <Route path="/leh" element={<Leh />} />
          <Route path="/spiti" element={<Spiti />} />
          <Route path="/kashmir" element={<Kashmir />} />
          <Route path="/rajasthan" element={<Rajasthan />} />
          <Route path="/kerala" element={<Kerala />} />
          <Route path="/goa" element={<Goa />} />
          <Route path="/uttrakhand" element={<Uttrakhand />} />
          <Route path="/:destination/package/:packageId" element={<PackageDetails />} />
        </Routes>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
