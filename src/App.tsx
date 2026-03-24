import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Navigation from "./components/Navigation";
import HomePage from "./pages/HomePage";
import AvionesPage from "./pages/AvionesPage";
import NotFoundPage from "./pages/NotFoundPage";
import AvionDetailPage from "./pages/AvionDetailPage";
import MecanicosPage from "./pages/MecanicosPage";
import MantenimientosPage from "./pages/MantenimientosPage";
import NuevoAvionPage from "./pages/NuevoAvionPage";

export default function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <BrowserRouter>
        <Navigation />
        <main style={{ flex: 1, padding: "20px", width: "100%", maxWidth: "1200px", margin: "0 auto" }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/aviones" element={<AvionesPage />} />
            <Route path="/aviones/:matricula" element={<AvionDetailPage />} />
            <Route path="/mecanicos" element={<MecanicosPage />} />
            <Route path="/mantenimientos" element={<MantenimientosPage />} />
            <Route path="/nuevo-avion" element={<NuevoAvionPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </BrowserRouter>
      <Footer />
    </div>
  );
}