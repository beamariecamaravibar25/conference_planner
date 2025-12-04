import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./Components/LandingPage";
import ProductSection from "./Components/ProductSection";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/products" element={<ProductSection />} />
        <Route path="ve" element={<LandingPage />} />

      </Routes>
    </Router>
  );
}

export default App;
