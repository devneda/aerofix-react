export interface Avion {
    matricula: string;
    modelo: string;
    capacidadPasajeros: number;
    horasVuelo: number;
    enServicio: boolean;
    fechaFabricacion: string;
    totalMantenimientos?: number;
    totalVuelos?: number;
}

export interface Mantenimiento {
    codigoOrden: string;
    descripcion: string;
    tiempoEstimadoHoras: number;
    costeTotal: number;
    finalizado: boolean;
    fechaEntrada: string;
    matriculaAvion?: string;
}

export interface Mecanico {
    id?: number;
    licenciaId: string;
    nombre: string;
    nivelExperiencia: number;
    salarioHora: number;
    disponible: boolean;
    fechaContratacion: string;
    totalMantenimientosAsignados?: number;
}

export interface Pieza {
    id?: number;
    referencia: string;
    nombre: string;
    stock: number;
    precioUnitario: number;
    esCritica: boolean;
    fechaUltimaRevision: string;
    piezasEmpleadas?: number;
}

export interface RegistroVuelo {
    id?: number;
    codigoVuelo: string;
    origenDestino: string;
    distanciaKm: number;
    combustibleConsumido?: number;
    incidenciasReportadas?: boolean;
    fechaVuelo?: string;
    avion?: { matricula: string };
}