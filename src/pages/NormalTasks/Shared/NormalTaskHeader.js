import React from "react";
import Button from "../../../components/Button/Button";
import { FaPlus } from "react-icons/fa";

const NormalTaskHeader = ({ handleNewTask }) => {
  return (
    <div className="normal-header">
      <div>
        <h1 className="backlink-title">Normal Tasks</h1>
        <p className="backlink-subtitle">
          Organize tasks into groups and manage your workflow
        </p>
      </div>

      <Button
        label="New Backlink Task"
        icon={FaPlus}
        variant="secondary"
        onClick={handleNewTask}
      />
      <Button
        label="New Backlink Task"
        icon={FaPlus}
        variant="primary"
        onClick={handleNewTask}
      />
    </div>
  );
};

export default NormalTaskHeader;
