import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { trafficData } from "../../../../constants/dashboard.data";
import ChartTooltip from "./Shared/ChartTooltip";

const TrafficChart = ({ theme }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={trafficData}>
        <XAxis dataKey="month" stroke="#888" />
        <YAxis stroke="#888" />
        <Tooltip
          content={<ChartTooltip theme={theme} />}
          cursor={{ stroke: "#e53935", strokeWidth: 1 }}
        />

        <Area
          type="monotone"
          dataKey="organic"
          stroke="#e53935"
          fill="rgba(229,57,53,0.35)"
        />

        <Area
          type="monotone"
          dataKey="paid"
          stroke="#ff8a80"
          fill="rgba(255,138,128,0.2)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default TrafficChart;


