import React from "react";
import Button from "../../../components/Button/Button";
import { FaPlus } from "react-icons/fa";

const BacklinkHeader = ({ handleNewTask }) => {
  return (
    <div className="backlink-header">
      <div>
        <h1 className="backlink-title">Backlink Manager</h1>
        <p className="backlink-subtitle">
          Manage your backlink outreach and maintenance tasks
        </p>
      </div>

      <Button
        label="New Backlink Task"
        icon={FaPlus}
        variant="primary"
        onClick={handleNewTask}
      />
    </div>
  );
};

export default BacklinkHeader;
