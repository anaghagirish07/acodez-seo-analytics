import React from "react";
import SearchBar from "../../../components/Searchbar/Searchbar";
import Dropdown from "../../../components/Dropdown/Dropdown";
import SearchInput from "../../../components/SearchInput/SearchInput";
import Button from "../../../components/Button/Button";
import { FiX } from "react-icons/fi";

const ContentTaskBody = (props) => {
  const {
    search,
    setSearch,
    status,
    setStatus,
    statusData,
    priority,
    setPriority,
    priorityData,
    assignee,
    setAssignee,
    handleClearFilters,
    showClearBtn,
  } = props;

  return (
    <div className="filters">
      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search tasks..."
      />

      <Dropdown
        value={status}
        options={statusData}
        onChange={(value) => setStatus(value)}
      />

      <Dropdown
        value={priority}
        options={priorityData}
        onChange={(value) => setPriority(value)}
      />

      <SearchInput
        placeholder="Assignee"
        value={assignee}
        onChange={(e) => setAssignee(e.target.value)}
      />
      {showClearBtn && (
        <Button
          label="Clear"
          icon={FiX}
          variant="clear"
          onClick={handleClearFilters}
        />
      )}
    </div>
  );
};

export default ContentTaskBody;
