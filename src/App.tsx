import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./screens/landing-page";
import MarketplacePage from "./screens/marketplace-page";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} index />
        <Route path="/marketplace" element={<MarketplacePage />} />
      </Routes>
    </BrowserRouter>
  )
}
