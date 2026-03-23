import { Plane } from "lucide-react";

export default function Header() {
    return (
        <header
        style={{
            backgroundColor: "#1e3a8a",
            color: "white",
            padding: "15px 0",
            textAlign: "center",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            width: "100%",
        }}
        >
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
        <p style={{ margin: "5px 0 0", fontSize: "14px" }}>
            Gestión Integral de Taller Aeronáutico
        </p>
        </header>
    );
}