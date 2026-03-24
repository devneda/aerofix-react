import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import type { Avion } from "../types/aerofix";
import { ArrowLeft, Plane, Loader2, AlertCircle, Calendar, Users, Activity, Clock } from "lucide-react";

export default function AvionDetailPage() {
    const { matricula } = useParams<{ matricula: string }>();
    const [avion, setAvion] = useState<Avion | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch(`http://localhost:8080/api/aviones/${matricula}`)
        .then((res) => {
            if (!res.ok) {
            if (res.status === 404) throw new Error("Avión no encontrado");
            throw new Error("Error en la respuesta de la API");
            }
            return res.json();
        })
        .then((data: Avion) => {
            setAvion(data);
            setLoading(false);
        })
        .catch((err) => {
            setError(err.message || "No se pudo conectar con el servidor");
            setLoading(false);
        });
    }, [matricula]);

    if (loading) {
        return (
        <div style={{ display: "flex", justifyContent: "center", padding: "40px" }}>
            <Loader2 size={40} color="#1e3a8a" style={{ animation: "spin 1s linear infinite" }} />
        </div>
        );
    }

    if (error || !avion) {
        return (
        <div style={{ textAlign: "center", padding: "40px", color: "#dc2626" }}>
            <AlertCircle size={40} style={{ margin: "0 auto", display: "block", marginBottom: "10px" }} />
            <p>{error}</p>
            <Link to="/aviones" style={{ color: "#1e3a8a", textDecoration: "none", marginTop: "20px", display: "inline-block" }}>
            Volver al listado
            </Link>
        </div>
        );
    }

    return (
        <div className="detalle-tarjeta" style={{ maxWidth: "800px", margin: "0 auto", background: "white", padding: "40px", borderRadius: "16px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}>
        <Link to="/aviones" style={{ display: "flex", alignItems: "center", gap: "8px", color: "#64748b", textDecoration: "none", marginBottom: "24px" }}>
            <ArrowLeft size={20} />
            Volver a la flota
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "32px", borderBottom: "1px solid #e2e8f0", paddingBottom: "20px" }}>
            <Plane size={48} color="#1e3a8a" />
            <div>
            <h1 style={{ margin: 0, color: "#0f172a", fontSize: "2rem" }}>{avion.matricula}</h1>
            <p style={{ margin: "4px 0 0 0", color: "#64748b", fontSize: "1.2rem" }}>{avion.modelo}</p>
            </div>
            <div style={{ marginLeft: "auto" }}>
            <span
                style={{
                padding: "8px 16px",
                borderRadius: "999px",
                fontSize: "14px",
                fontWeight: 600,
                backgroundColor: avion.enServicio ? "#dcfce7" : "#fee2e2",
                color: avion.enServicio ? "#166534" : "#991b1b",
                }}
            >
                {avion.enServicio ? "Operativo" : "Mantenimiento"}
            </span>
            </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Users size={24} color="#64748b" />
            <div>
                <p style={{ margin: 0, fontSize: "14px", color: "#64748b" }}>Capacidad</p>
                <p style={{ margin: 0, fontSize: "18px", fontWeight: 500 }}>{avion.capacidadPasajeros} pasajeros</p>
            </div>
            </div>
            
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Clock size={24} color="#64748b" />
            <div>
                <p style={{ margin: 0, fontSize: "14px", color: "#64748b" }}>Horas de vuelo</p>
                <p style={{ margin: 0, fontSize: "18px", fontWeight: 500 }}>{avion.horasVuelo} hrs</p>
            </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Calendar size={24} color="#64748b" />
            <div>
                <p style={{ margin: 0, fontSize: "14px", color: "#64748b" }}>Fecha de fabricación</p>
                <p style={{ margin: 0, fontSize: "18px", fontWeight: 500 }}>{avion.fechaFabricacion}</p>
            </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Activity size={24} color="#64748b" />
            <div>
                <p style={{ margin: 0, fontSize: "14px", color: "#64748b" }}>Mantenimientos registrados</p>
                <p style={{ margin: 0, fontSize: "18px", fontWeight: 500 }}>{avion.totalMantenimientos ?? 0}</p>
            </div>
            </div>
        </div>
        </div>
    );
}