import type { Mecanico } from "../types/aerofix";
import StatusBadge from "./StatusBadge";
import { UserCircle } from "lucide-react";
import "./MecanicoCard.css";

interface MecanicoCardProps {
  mecanico: Mecanico;
}

export default function MecanicoCard({ mecanico }: MecanicoCardProps) {
    return (
        <div className="mecanico-card">
        <div className="mecanico-card-header">
            <h2>
            <UserCircle size={24} color="#64748b" />
            {mecanico.nombre}
            </h2>
            <p><strong>Licencia:</strong> {mecanico.licenciaId}</p>
            <p><strong>Nivel Experiencia:</strong> Nivel {mecanico.nivelExperiencia}</p>
            <p><strong>Salario:</strong> {mecanico.salarioHora} €/h</p>
            <p><strong>Contratación:</strong> {mecanico.fechaContratacion}</p>
        </div>
        
        <div className="mecanico-card-footer">
            <StatusBadge 
            active={mecanico.disponible} 
            textActive="Disponible" 
            textInactive="Asignado" 
            />
        </div>
        </div>
    );
}