import { NavLink } from "react-router-dom";
import { Home, Plane, Wrench, Users, PlusCircle } from "lucide-react";

export default function Navigation() {
    const navLinkStyle = ({ isActive }: { isActive: boolean }) => ({
        color: "white",
        textDecoration: "none",
        padding: "8px 16px",
        borderRadius: "6px",
        backgroundColor: isActive ? "rgba(255,255,255,0.2)" : "transparent",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        transition: "background-color 0.2s",
    });

    return (
        <nav
        style={{
            display: "flex",
            justifyContent: "center",
            gap: "24px",
            padding: "16px 0",
            backgroundColor: "#334155",
            fontSize: "16px",
            fontWeight: 500,
            borderBottom: "1px solid rgba(255,255,255,0.15)",
        }}
        >
        <NavLink to="/" style={navLinkStyle}>
            <Home size={20} />
            Inicio
        </NavLink>

        <NavLink to="/aviones" style={navLinkStyle}>
            <Plane size={20} />
            Aviones
        </NavLink>

        <NavLink to="/mantenimientos" style={navLinkStyle}>
            <Wrench size={20} />
            Mantenimientos
        </NavLink>

        <NavLink to="/mecanicos" style={navLinkStyle}>
            <Users size={20} />
            Mecánicos
        </NavLink>
        <NavLink to="/nuevo-avion" style={navLinkStyle}>
            <PlusCircle size={20} />
            Nuevo Avión
        </NavLink>
        </nav>
    );
}