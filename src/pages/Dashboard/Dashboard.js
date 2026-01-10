import React from "react";
import "./dashboard.css";
import DashboardHeader from "./Shared/DashboardHeader";
import KPIData from "./Shared/KPICards/KPICards.data";
import KPICards from "./Shared/KPICards/KPICards";
import "./Shared/KPICards/kpicard.css";
import TrafficChart from "./Shared/Charts/TrafficChart";
import KeywordChart from "./Shared/Charts/KeywordChart ";
import "./Shared/Charts/chart.css";
import BacklinksCharts from "./Shared/Charts/BacklinksCharts";
import {
  keywordTableColumns,
  keywordTableData,
} from "../../constants/dashboard.data";
import Table from "../../components/Table/Table";

const Dashboard = ({ theme }) => {
  return (
    <div className="main-page">
      <DashboardHeader />
      <div className="kpi-grid">
        {KPIData.map((item) => (
          <KPICards
            key={item.id}
            title={item.title}
            value={item.value}
            change={item.change}
            trend={item.trend}
            icon={item.icon}
          />
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3 className="chart-title">Traffic Overview</h3>
          <TrafficChart theme={theme} />
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Keyword Rankings Trend</h3>
          <KeywordChart theme={theme} />
        </div>
      </div>

      <div className="charts-full">
        <BacklinksCharts theme={theme} />
      </div>
      <div className="dashboard-table">
        <Table columns={keywordTableColumns} dataSource={keywordTableData} />
      </div>
    </div>
  );
};

export default Dashboard;
