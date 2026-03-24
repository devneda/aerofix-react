import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Avion } from "../types/aerofix";
import { Plane, Search, AlertCircle, Loader2 } from "lucide-react";

export default function AvionesPage() {
    const [aviones, setAviones] = useState<Avion[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [busqueda, setBusqueda] = useState("");
    const [filtroServicio, setFiltroServicio] = useState("todos");

    useEffect(() => {
        fetch("http://localhost:8080/api/aviones")
        .then((res) => {
            if (!res.ok) throw new Error("Error en la respuesta de la API");
            return res.json();
        })
        .then((data: Avion[]) => {
            setAviones(data);
            setLoading(false);
        })
        .catch((err) => {
            setError(err.message || "No se pudo conectar con el servidor");
            setLoading(false);
        });
    }, []);

    const avionesFiltrados = aviones.filter((avion) => {
        const coincideTexto =
        avion.matricula.toLowerCase().includes(busqueda.toLowerCase()) ||
        avion.modelo.toLowerCase().includes(busqueda.toLowerCase());

        if (filtroServicio === "todos") return coincideTexto;
        
        const enServicio = filtroServicio === "activos";
        return coincideTexto && avion.enServicio === enServicio;
    });

    if (loading) {
        return (
        <div style={{ display: "flex", justifyContent: "center", padding: "40px" }}>
            <Loader2 size={40} color="#1e3a8a" style={{ animation: "spin 1s linear infinite" }} />
        </div>
        );
    }

    if (error) {
        return (
        <div style={{ textAlign: "center", padding: "40px", color: "#dc2626" }}>
            <AlertCircle size={40} style={{ margin: "0 auto", display: "block", marginBottom: "10px" }} />
            <p>{error}</p>
        </div>
        );
    }

    return (
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
            <Plane size={28} color="#1e3a8a" />
            <h1 style={{ margin: 0, color: "#1e3a8a" }}>Flota de Aviones</h1>
        </div>

        <div style={{ display: "flex", gap: "16px", marginBottom: "24px", flexWrap: "wrap" }}>
            <div
            style={{
                display: "flex",
                alignItems: "center",
                background: "white",
                padding: "8px 12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                flex: 1,
                minWidth: "250px",
            }}
            >
            <Search size={18} color="#64748b" style={{ marginRight: "8px" }} />
            <input
                type="text"
                placeholder="Buscar por matrícula o modelo..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                style={{ border: "none", outline: "none", width: "100%", fontSize: "16px" }}
            />
            </div>

            <select
            value={filtroServicio}
            onChange={(e) => setFiltroServicio(e.target.value)}
            style={{
                padding: "8px 12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "16px",
                background: "white",
                outline: "none",
            }}
            >
            <option value="todos">Todos los estados</option>
            <option value="activos">En Servicio</option>
            <option value="inactivos">Fuera de Servicio</option>
            </select>
        </div>

        {avionesFiltrados.length === 0 ? (
            <div style={{ textAlign: "center", color: "#64748b", padding: "40px", background: "white", borderRadius: "12px" }}>
            <p>No se encontraron aviones que coincidan con los criterios de búsqueda.</p>
            </div>
        ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
            {avionesFiltrados.map((avion) => (
                <div
                key={avion.matricula}
                style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "12px",
                    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                }}
                >
                <div>
                    <h2 style={{ margin: "0 0 10px 0", fontSize: "20px", color: "#0f172a" }}>
                    {avion.matricula}
                    </h2>
                    <p style={{ margin: "4px 0", color: "#475569" }}>
                    <strong>Modelo:</strong> {avion.modelo}
                    </p>
                    <p style={{ margin: "4px 0", color: "#475569" }}>
                    <strong>Capacidad:</strong> {avion.capacidadPasajeros} pax
                    </p>
                </div>
                <div style={{ marginTop: "16px" }}>
                    <span
                    style={{
                        display: "inline-block",
                        padding: "4px 12px",
                        borderRadius: "999px",
                        fontSize: "14px",
                        fontWeight: 500,
                        backgroundColor: avion.enServicio ? "#dcfce7" : "#fee2e2",
                        color: avion.enServicio ? "#166534" : "#991b1b",
                    }}
                    >
                    {avion.enServicio ? "Operativo" : "Mantenimiento"}
                    </span>
                    <div style={{ marginTop: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Link
                    to={`/aviones/${avion.matricula}`}
                    style={{
                        padding: "6px 16px",
                        backgroundColor: "#1e3a8a",
                        color: "white",
                        textDecoration: "none",
                        borderRadius: "6px",
                        fontSize: "14px",
                        fontWeight: 500,
                    }}
                    >
                    Ver detalle
                    </Link>
                </div>
                </div>
                </div>
            ))}
            </div>
        )}
        </div>
    );
}