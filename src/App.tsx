import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Navigation from "./components/Navigation";

export default function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <BrowserRouter>
        <Navigation />
        <main style={{ flex: 1, padding: "20px" }}>
          <Routes>
          </Routes>
        </main>
      </BrowserRouter>
      <Footer />
    </div>
  );
}