import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Screen/Home";
import About from "./Screen/About";
import Contact from "./Screen/Contact";
import AntDesign from "./Screen/AntDesign";
import LandingPage from "./Screen/LandingPage";
import Posting from "./Screen/Posting";
import Crud from "./Screen/Crud";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/antdesign" element={<AntDesign />} />
        <Route path="/landingpage" element={<LandingPage />} />
        <Route path="/posting" element={<Posting />} />
        <Route path="/crud" element={<Crud />} />
      </Routes>
    </BrowserRouter>
  );
}
