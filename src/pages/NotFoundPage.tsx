import { Link } from "react-router-dom";

export default function NotFoundPage() {
    return (
        <div style={{ textAlign: "center", padding: "4rem" }}>
        <h1 style={{ fontSize: "4rem", margin: "0.5rem 0", color: "#1e3a8a" }}>404</h1>
        <p style={{ marginBottom: "2rem", color: "#475569", fontSize: "1.2rem" }}>
            La página que buscas no existe en el sistema AeroFix.
        </p>
        <Link 
            to="/" 
            style={{ 
            color: "white", 
            backgroundColor: "#1e3a8a", 
            padding: "10px 20px", 
            borderRadius: "8px", 
            textDecoration: "none" 
            }}
        >
            Volver al inicio
        </Link>
        </div>
    );
}