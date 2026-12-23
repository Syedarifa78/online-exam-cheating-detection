function SuspicionBadge({ level }) {
  const config = {
    HIGH: {
      label: "HIGH",
      color: "#e74c3c",
      icon: "🔥"
    },
    MEDIUM: {
      label: "MEDIUM",
      color: "#f39c12",
      icon: "⚠️"
    },
    LOW: {
      label: "LOW",
      color: "#2ecc71",
      icon: "ℹ️"
    },
    NONE: {
      label: "CLEAN",
      color: "#95a5a6",
      icon: "✔️"
    }
  };

  const badge = config[level] || config.NONE;

  return (
    <span
      style={{
        padding: "6px 12px",
        borderRadius: "14px",
        backgroundColor: badge.color,
        color: "#fff",
        fontSize: "12px",
        fontWeight: "bold",
        display: "inline-flex",
        alignItems: "center",
        gap: "6px"
      }}
    >
      <span>{badge.icon}</span>
      {badge.label}
    </span>
  );
}

export default SuspicionBadge;
