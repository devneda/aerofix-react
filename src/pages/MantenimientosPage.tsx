import { useEffect, useState } from "react";
import type { Mantenimiento } from "../types/aerofix";
import { Wrench, Search, AlertCircle, Loader2 } from "lucide-react";
import MantenimientoCard from "../components/MantenimientoCard";
import "./MantenimientosPage.css";

export default function MantenimientosPage() {
    const [mantenimientos, setMantenimientos] = useState<Mantenimiento[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [busqueda, setBusqueda] = useState("");
    const [filtroEstado, setFiltroEstado] = useState("todos");

    useEffect(() => {
        fetch("http://localhost:8080/api/mantenimientos")
        .then((res) => {
            if (!res.ok) throw new Error("Error en la respuesta de la API");
            return res.json();
        })
        .then((data: Mantenimiento[]) => {
            setMantenimientos(data);
            setLoading(false);
        })
        .catch((err) => {
            setError(err.message || "No se pudo conectar con el servidor");
            setLoading(false);
        });
    }, []);

    const mantenimientosFiltrados = mantenimientos.filter((mant) => {
        const textoBuscado = busqueda.toLowerCase();
        const coincideTexto =
        mant.codigoOrden.toLowerCase().includes(textoBuscado) ||
        mant.descripcion.toLowerCase().includes(textoBuscado) ||
        (mant.matriculaAvion && mant.matriculaAvion.toLowerCase().includes(textoBuscado));

        if (filtroEstado === "todos") return coincideTexto;
        
        const estaFinalizado = filtroEstado === "completados";
        return coincideTexto && mant.finalizado === estaFinalizado;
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
            <Wrench size={28} />
            <h1 style={{ margin: 0 }}>Registro de Mantenimientos</h1>
        </div>

        <div className="filters-container">
            <div className="search-box">
            <Search size={18} color="#64748b" />
            <input
                type="text"
                placeholder="Buscar por orden, descripción o matrícula..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
            />
            </div>

            <select
            className="select-filter"
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            >
            <option value="todos">Todos los estados</option>
            <option value="completados">Completados</option>
            <option value="pendientes">En Proceso</option>
            </select>
        </div>
        <div style={{ marginBottom: "16px", color: "#64748b", fontSize: "0.95rem", fontWeight: 500 }}>
            Mostrando {mantenimientosFiltrados.length} de {mantenimientos.length} registros de mantenimiento
        </div>

        {mantenimientosFiltrados.length === 0 ? (
            <div className="empty-state">
            <p>No se encontraron mantenimientos con esos criterios.</p>
            </div>
        ) : (
            <div className="grid-container">
            {mantenimientosFiltrados.map((mant) => (
                <MantenimientoCard key={mant.codigoOrden} mantenimiento={mant} />
            ))}
            </div>
        )}
        </div>
    );
}