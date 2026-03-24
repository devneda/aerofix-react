import "./StatusBadge.css";

interface StatusBadgeProps {
    active: boolean;
    textActive: string;
    textInactive: string;
}

export default function StatusBadge({ active, textActive, textInactive }: StatusBadgeProps) {
    const badgeClass = active ? "badge-active" : "badge-inactive";

    return (
        <span className={`status-badge ${badgeClass}`}>
        {active ? textActive : textInactive}
        </span>
    );
}