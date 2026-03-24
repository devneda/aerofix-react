import type { Mantenimiento } from "../types/aerofix";
import StatusBadge from "./StatusBadge";
import { Wrench } from "lucide-react";
import "./MantenimientoCard.css";

interface MantenimientoCardProps {
    mantenimiento: Mantenimiento;
}

export default function MantenimientoCard({ mantenimiento }: MantenimientoCardProps) {

    const fechaFormateada = new Date(mantenimiento.fechaEntrada).toLocaleDateString();

    return (
        <div className="mantenimiento-card">
        <div className="mantenimiento-card-header">
            <h2>
            <Wrench size={20} color="#64748b" />
            Orden: {mantenimiento.codigoOrden}
            </h2>
            <p><strong>Avión:</strong> {mantenimiento.matriculaAvion || "No asignado"}</p>
            <p><strong>Fecha Entrada:</strong> {fechaFormateada}</p>
            <p><strong>Coste Total:</strong> {mantenimiento.costeTotal} €</p>
        </div>

        <div className="mantenimiento-card-desc">
            {mantenimiento.descripcion}
        </div>
        
        <div className="mantenimiento-card-footer">
            <StatusBadge 
            active={mantenimiento.finalizado} 
            textActive="Completado" 
            textInactive="En proceso" 
            />
            <span style={{ fontSize: "0.9rem", color: "#64748b", fontWeight: 500 }}>
            {mantenimiento.tiempoEstimadoHoras} hrs estimadas
            </span>
        </div>
        </div>
    );
}