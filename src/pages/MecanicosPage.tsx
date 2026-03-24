import { useEffect, useState } from "react";
import type { Mecanico } from "../types/aerofix";
import { Users, Search, AlertCircle, Loader2 } from "lucide-react";
import MecanicoCard from "../components/MecanicoCard";
import "./MecanicosPage.css";

export default function MecanicosPage() {
    const [mecanicos, setMecanicos] = useState<Mecanico[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [busqueda, setBusqueda] = useState("");
    const [filtroDisponibilidad, setFiltroDisponibilidad] = useState("todos");

    useEffect(() => {
        fetch("http://localhost:8080/api/mecanicos")
        .then((res) => {
            if (!res.ok) throw new Error("Error en la respuesta de la API");
            return res.json();
        })
        .then((data: Mecanico[]) => {
            setMecanicos(data);
            setLoading(false);
        })
        .catch((err) => {
            setError(err.message || "No se pudo conectar con el servidor");
            setLoading(false);
        });
    }, []);

    const mecanicosFiltrados = mecanicos.filter((mecanico) => {
        const coincideTexto =
        mecanico.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        mecanico.licenciaId.toLowerCase().includes(busqueda.toLowerCase());

        if (filtroDisponibilidad === "todos") return coincideTexto;
        
        const disponible = filtroDisponibilidad === "disponibles";
        return coincideTexto && mecanico.disponible === disponible;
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
        <div className="empty-state" style={{ color: "#dc2626" }}>
            <AlertCircle size={40} style={{ margin: "0 auto", display: "block", marginBottom: "10px" }} />
            <p>{error}</p>
        </div>
        );
    }

    return (
        <div className="page-container">
        <div className="page-header">
            <Users size={28} />
            <h1 style={{ margin: 0 }}>Plantilla de Mecánicos</h1>
        </div>

        <div className="filters-container">
            <div className="search-box">
            <Search size={18} color="#64748b" />
            <input
                type="text"
                placeholder="Buscar por nombre o licencia..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
            />
            </div>

            <select
            className="select-filter"
            value={filtroDisponibilidad}
            onChange={(e) => setFiltroDisponibilidad(e.target.value)}
            >
            <option value="todos">Todos los mecánicos</option>
            <option value="disponibles">Disponibles</option>
            <option value="asignados">Asignados</option>
            </select>
        </div>
        <div style={{ marginBottom: "16px", color: "#64748b", fontSize: "0.95rem", fontWeight: 500 }}>
            Mostrando {mecanicosFiltrados.length} de {mecanicos.length} mecánicos
        </div>

        {mecanicosFiltrados.length === 0 ? (
            <div className="empty-state">
            <p>No se encontraron mecánicos que coincidan con los criterios de búsqueda.</p>
            </div>
        ) : (
            <div className="grid-container">
            {mecanicosFiltrados.map((mecanico) => (
                <MecanicoCard key={mecanico.licenciaId} mecanico={mecanico} />
            ))}
            </div>
        )}
        </div>
    );
}