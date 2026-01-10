const ChangeCell = ({ value }) => {
  if (!value) return <span className="muted">-</span>;

  return (
    <span className={`change-value`}>
      {value.type === "up" ? "↗" : "↘"} {value.value}
    </span>
  );
};

export default ChangeCell