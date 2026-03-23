export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer
        style={{
            backgroundColor: "#f8fafc",
            color: "#334155",
            padding: "10px 0",
            textAlign: "center",
            fontSize: "12px",
            borderTop: "1px solid #e2e8f0",
            width: "100%",
        }}
        >
        <p style={{ margin: "5px 0" }}>
            &copy; {currentYear} AeroFix - 2º DAM Diseño de Interfaces.
        </p>
        </footer>
    );
}