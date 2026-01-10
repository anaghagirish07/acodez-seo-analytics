import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { keywordTrendData } from "../../../../constants/dashboard.data";
import ChartTooltip from "./Shared/ChartTooltip";

const KeywordChart = ({theme}) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={keywordTrendData}>
        <XAxis dataKey="week" stroke="#888" />
        <YAxis stroke="#888" />
         <Tooltip
          content={<ChartTooltip theme={theme} />}
          cursor={{ stroke: "#e53935", strokeWidth: 1 }}
        />

        <Line
          type="monotone"
          dataKey="rankings"
          stroke="#e53935"
          strokeWidth={3}
          dot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default KeywordChart;
