import React from "react";

const ChartTooltip = ({ active, payload, label, theme }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className={`chart-tooltip ${theme}`}>
      <p className="tooltip-label">{label}</p>

      {payload.map((item, index) => (
        <p
          key={index}
          className="tooltip"
          style={{ color: item.stroke || item.color }}
        >
          {item.name} : {item.value}
        </p>
      ))}
    </div>
  );
};

export default ChartTooltip;
