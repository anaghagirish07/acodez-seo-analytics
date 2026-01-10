import React from "react";
import Button from "../../../components/Button/Button";
import { FaPlus } from "react-icons/fa";

const ContentTaskHeader = ({handleNewTask}) => {
  return (
    <div>
      <div className="backlink-header">
        <div>
          <h1 className="contenttask-title">Content Tasks</h1>
          <p className="contenttask-subtitle">
            Create and manage your content creation tasks
          </p>
        </div>

        <Button
          label="New Content Task"
          icon={FaPlus}
          variant="primary"
          onClick={handleNewTask}
        />
      </div>
    </div>
  );
};

export default ContentTaskHeader;
