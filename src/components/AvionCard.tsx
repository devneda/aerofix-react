import { Link } from "react-router-dom";
import type { Avion } from "../types/aerofix";
import StatusBadge from "./StatusBadge";
import "./AvionCard.css";

interface AvionCardProps {
    avion: Avion;
}

export default function AvionCard({ avion }: AvionCardProps) {
    return (
        <div className="avion-card">
        <div className="avion-card-header">
            <h2>{avion.matricula}</h2>
            <p><strong>Modelo:</strong> {avion.modelo}</p>
            <p><strong>Capacidad:</strong> {avion.capacidadPasajeros} pax</p>
        </div>
        
        <div className="avion-card-footer">
            <StatusBadge 
            active={avion.enServicio} 
            textActive="Operativo" 
            textInactive="Mantenimiento" 
            />
            <Link to={`/aviones/${avion.matricula}`} className="btn-link">
            Ver detalle
            </Link>
        </div>
        </div>
    );
}