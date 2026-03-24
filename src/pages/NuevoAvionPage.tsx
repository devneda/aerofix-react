import { useState } from "react";
import { useForm } from "react-hook-form";
import { Plane, Save, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import "./NuevoAvionPage.css";

interface AvionFormData {
    matricula: string;
    modelo: string;
    capacidadPasajeros: number;
    horasVuelo: number;
    fechaFabricacion: string;
    enServicio: boolean;
}

export default function NuevoAvionPage() {
    const [exito, setExito] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [apiError, setApiError] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<AvionFormData>();

    const onSubmit = async (data: AvionFormData) => {
        setIsSubmitting(true);
        setApiError("");
        setExito(false);

        try {
        const response = await fetch("http://localhost:8080/api/aviones", {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error("Error al registrar el avión. Comprueba que la matrícula no exista ya.");
        }

        setExito(true);
        reset();

        // Ocultar el mensaje de éxito después de 4 segundos
        setTimeout(() => {
            setExito(false);
        }, 4000);
        
        } catch (error: unknown) {
            if (error instanceof Error) {
                setApiError(error.message);
            } else {
                setApiError("No se pudo conectar con el servidor.");
            }
            } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="page-container">
        <div className="page-header" style={{ justifyContent: "center" }}>
            <Plane size={28} />
            <h1 style={{ margin: 0 }}>Registrar Nuevo Avión</h1>
        </div>

        <div className="form-container">
            {exito && (
            <div className="success-message">
                <CheckCircle size={20} style={{ verticalAlign: "middle", marginRight: "8px" }} />
                ¡Avión registrado correctamente en la base de datos de AeroFix!
            </div>
            )}

            {apiError && (
            <div style={{ backgroundColor: "#fee2e2", color: "#991b1b", padding: "15px", borderRadius: "6px", marginBottom: "20px", border: "1px solid #f87171", display: "flex", alignItems: "center", gap: "8px" }}>
                <AlertCircle size={20} />
                {apiError}
            </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="form-group">
                <label htmlFor="matricula">Matrícula</label>
                <input
                id="matricula"
                className={`form-control ${errors.matricula ? "error" : ""}`}
                placeholder="Ej: EC-123"
                {...register("matricula", {
                    required: "La matrícula es obligatoria",
                    pattern: {
                    value: /^[A-Z]{2}-\d{3,4}$/,
                    message: "Formato inválido (Ej: EC-1234 o US-432)",
                    },
                })}
                />
                {errors.matricula && <p className="error-message">{errors.matricula.message}</p>}
            </div>

            <div className="form-group">
                <label htmlFor="modelo">Modelo de Aeronave</label>
                <input
                id="modelo"
                className={`form-control ${errors.modelo ? "error" : ""}`}
                placeholder="Ej: Airbus A320 Neo"
                {...register("modelo", {
                    required: "El modelo es obligatorio",
                    minLength: { value: 3, message: "Mínimo 3 caracteres" },
                })}
                />
                {errors.modelo && <p className="error-message">{errors.modelo.message}</p>}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                <div className="form-group">
                <label htmlFor="capacidadPasajeros">Capacidad (Pasajeros)</label>
                <input
                    id="capacidadPasajeros"
                    type="number"
                    className={`form-control ${errors.capacidadPasajeros ? "error" : ""}`}
                    {...register("capacidadPasajeros", {
                    required: "Obligatorio",
                    min: { value: 1, message: "Mínimo 1 pasajero" },
                    })}
                />
                {errors.capacidadPasajeros && <p className="error-message">{errors.capacidadPasajeros.message}</p>}
                </div>

                <div className="form-group">
                <label htmlFor="horasVuelo">Horas de Vuelo Iniciales</label>
                <input
                    id="horasVuelo"
                    type="number"
                    step="0.1"
                    className={`form-control ${errors.horasVuelo ? "error" : ""}`}
                    {...register("horasVuelo", {
                    required: "Obligatorio",
                    min: { value: 0, message: "No puede ser negativo" },
                    })}
                />
                {errors.horasVuelo && <p className="error-message">{errors.horasVuelo.message}</p>}
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="fechaFabricacion">Fecha de Fabricación</label>
                <input
                id="fechaFabricacion"
                type="date"
                className={`form-control ${errors.fechaFabricacion ? "error" : ""}`}
                {...register("fechaFabricacion", {
                    required: "La fecha es obligatoria",
                })}
                />
                {errors.fechaFabricacion && <p className="error-message">{errors.fechaFabricacion.message}</p>}
            </div>

            <div className="form-group" style={{ flexDirection: "row", alignItems: "center", gap: "10px" }}>
                <input
                id="enServicio"
                type="checkbox"
                style={{ width: "18px", height: "18px", cursor: "pointer" }}
                {...register("enServicio")}
                />
                <label htmlFor="enServicio" style={{ cursor: "pointer", margin: 0 }}>
                Marcar como activo / en servicio
                </label>
            </div>

            <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
                style={{ opacity: isSubmitting ? 0.7 : 1 }}
            >
                {isSubmitting ? (
                <Loader2 size={20} style={{ animation: "spin 1s linear infinite" }} />
                ) : (
                <Save size={20} />
                )}
                {isSubmitting ? "Guardando..." : "Guardar Avión"}
            </button>
            </form>
        </div>
        </div>
    );
}