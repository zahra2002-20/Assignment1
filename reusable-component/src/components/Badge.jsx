function Badge({ label, value }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "8px",
        borderRadius: "8px",
      }}
    >
      <strong>{label}:</strong> {value}
    </div>
  );
}

export default Badge;
