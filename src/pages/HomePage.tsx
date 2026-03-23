import { Plane } from "lucide-react";

export default function HomePage() {
    return (
        <div
        style={{
            maxWidth: "900px",
            margin: "40px auto",
            padding: "40px",
            background: "white",
            borderRadius: "16px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
            textAlign: "center",
        }}
        >
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
            <Plane size={64} color="#1e3a8a" />
        </div>
        <h1 style={{ fontSize: "2.8rem", color: "#1e3a8a", marginBottom: "20px" }}>
            Bienvenido a AeroFix
        </h1>
        <p style={{ fontSize: "1.25rem", color: "#475569", marginBottom: "40px" }}>
            Sistema integral de gestión para mantenimiento aeronáutico.
        </p>
        <div style={{ color: "#334155", fontWeight: "500" }}>
            Selecciona una opción en el menú superior para comenzar a gestionar la flota.
        </div>
        </div>
    );
}