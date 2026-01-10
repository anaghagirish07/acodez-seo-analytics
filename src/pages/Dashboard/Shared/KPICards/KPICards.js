import React from "react";

const KPICards = (props) => {
  const { title, value, change, trend, icon } = props;
  return (
    <div className="kpi-card">
      <div className="kpi-header">
        <span className="kpi-title">{title}</span>
        <span className="kpi-icon">{icon}</span>
      </div>

      <div className="kpi-value">{value}</div>

      <div className={`kpi-change ${trend}`}>
        {trend === "up" ? "↗" : "↘"} {change}
      </div>
    </div>
  );
};

export default KPICards;
