import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Avion } from "../types/aerofix";
import { Plane, Search, AlertCircle, Loader2, PlusCircle } from "lucide-react";
import AvionCard from "../components/AvionCard";
import "./AvionesPage.css";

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
        <div className="empty-state" style={{ color: "#dc2626" }}>
            <AlertCircle size={40} style={{ margin: "0 auto", display: "block", marginBottom: "10px" }} />
            <p>{error}</p>
        </div>
        );
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <div className="page-header-title">
                <Plane size={28} />
                <h1 style={{ margin: 0 }}>Flota de Aviones</h1>
                </div>
                
                <Link to="/nuevo-avion" className="btn-nuevo">
                <PlusCircle size={20} />
                Nuevo Avión
                </Link>
            </div>

            <div className="filters-container">
                <div className="search-box">
                <Search size={18} color="#64748b" />
                <input
                    type="text"
                    placeholder="Buscar por matrícula o modelo..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />
                </div>

                <select
                className="select-filter"
                value={filtroServicio}
                onChange={(e) => setFiltroServicio(e.target.value)}>
                    <option value="todos">Todos los estados</option>
                    <option value="activos">En Servicio</option>
                    <option value="inactivos">Fuera de Servicio</option>
                </select>
            </div>
            <div style={{ marginBottom: "16px", color: "#64748b", fontSize: "0.95rem", fontWeight: 500 }}>
                Mostrando {avionesFiltrados.length} de {aviones.length} aviones
            </div>

            {avionesFiltrados.length === 0 ? (
                <div className="empty-state">
                    <p>No se encontraron aviones que coincidan con los criterios de búsqueda.</p>
                </div>
            ) : (
                <div className="grid-container">
                {avionesFiltrados.map((avion) => (
                    <AvionCard key={avion.matricula} avion={avion} />
                ))}
            </div>
            )}
        </div>
    );
}