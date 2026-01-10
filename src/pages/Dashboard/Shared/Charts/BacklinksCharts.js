import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { backlinkData } from "../../../../constants/dashboard.data";
import ChartTooltip from "./Shared/ChartTooltip";

const BacklinksCharts = ({ theme }) => {
  return (
    <div className="chart-card">
      <h3>Backlinks This Week</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={backlinkData}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border-color)"
            opacity={0.3}
          />

          <XAxis
            dataKey="day"
            stroke="var(--text-secondary)"
            tickLine={false}
            axisLine={{ stroke: "var(--border-color)" }}
          />

          <YAxis
            ticks={[0, 7, 14, 21, 28]}
            domain={[0, 28]}
            stroke="var(--text-secondary)"
            tickLine={false}
            axisLine={{ stroke: "var(--border-color)" }}
          />

          <Tooltip content={<ChartTooltip theme={theme} />} />

          <Bar
            dataKey="links"
            name="links"
            fill="#e53935"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BacklinksCharts;
