import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./layouts/Sidebar/Sidebar";
import Dashboard from "./pages/Dashboard/Dashboard";
import BacklinkManager from "./pages/BacklinkManager/BacklinkManager";
import ContentTasks from "./pages/ContentTasks/ContentTasks";
import NormalTasks from "./pages/NormalTasks/NormalTasks";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("dark");

  return (
    <BrowserRouter>
      <div className={`app-container ${theme}`}>
        <Sidebar theme={theme} setTheme={setTheme} />

        <div className="content-container">
          <Routes>
            <Route path="/" element={<Dashboard theme={theme} />} />
            <Route path="/backlinkManager" element={<BacklinkManager />} />
            <Route path="/contentTasks" element={<ContentTasks />} />
            <Route path="/normalTasks" element={<NormalTasks />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
