import { Plane, Moon, Sun } from "lucide-react";

interface HeaderProps {
    tema: string;
    toggleTema: () => void;
}

export default function Header({ tema, toggleTema }: HeaderProps) {
    return (
        <header
        style={{
            backgroundColor: tema === "dark" ? "#0f172a" : "#1e3a8a",
            color: "white",
            padding: "15px 20px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            transition: "background-color 0.3s",
        }}
        >
        <div style={{ flex: 1 }}></div> {/* Espaciador para centrar el título */}
        
        <div style={{ textAlign: "center", flex: 2 }}>
            <h1
            style={{
                margin: 0,
                fontSize: "24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
            }}
            >
            <Plane size={28} />
            AeroFix
            </h1>
            <p style={{ margin: "5px 0 0", fontSize: "14px", color: "#cbd5e1" }}>
            Gestión Integral de Taller Aeronáutico
            </p>
        </div>

        <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
            <button
            onClick={toggleTema}
            style={{
                background: "rgba(255, 255, 255, 0.1)",
                border: "none",
                color: "white",
                padding: "8px",
                borderRadius: "50%",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
            title={tema === "light" ? "Cambiar a Modo Oscuro" : "Cambiar a Modo Claro"}
            >
            {tema === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
        </div>
        </header>
    );
}