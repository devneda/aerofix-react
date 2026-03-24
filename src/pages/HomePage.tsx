import { Plane } from "lucide-react";
import "./HomePage.css";

export default function HomePage() {
    return (
        <div className="home-page-container detalle-tarjeta">
        
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
            <Plane size={64} className="home-icon" />
        </div>
        
        <h1 className="home-title">
            Bienvenido a AeroFix
        </h1>
        
        <p className="home-subtitle">
            Sistema integral de gestión para mantenimiento aeronáutico.
        </p>

        <div className="home-description">
            <p className="home-cta">
            Selecciona una opción en el menú superior para comenzar a gestionar la flota.
            </p>
        </div>
        </div>
    );
}