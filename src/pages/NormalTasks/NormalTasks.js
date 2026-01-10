import React, { useEffect, useState } from "react";
import "./normaltask.css";
import NormalTaskHeader from "./Shared/NormalTaskHeader";
import NormalTaskBody from "./Shared/NormalTaskBody";
import Table from "../../components/Table/Table";
import {
  normalTaskColumn,
  normalTaskTableData,
} from "../../constants/normalTasks.data";
import Popup from "../../components/Popup/Popup";
import TextField from "../../components/Textfield/Textfield";
import Button from "../../components/Button/Button";
import DateField from "../../components/DateField/DateField";
import Dropdown from "../../components/Dropdown/Dropdown";

const NormalTasks = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [assignee, setAssignee] = useState("");

  const [openPopup, setOpenPopup] = useState(false);

  const [taskTitle, setTaskTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [tasks, setTasks] = useState(normalTaskTableData);
  const [filteredTasks, setFilteredTasks] = useState(normalTaskTableData);

  const [isEdit, setIsEdit] = useState(false);
  const [editTaskId, setEditTaskId] = useState(null);

  const statusData = [
    { label: "All Status", value: "all" },
    { label: "Todo", value: "todo" },
    { label: "In Progress", value: "in-progress" },
    { label: "Completed", value: "completed" },
  ];

  const priorityData = [
    { label: "All Priority", value: "all" },
    { label: "Low", value: "low" },
    { label: "Medium", value: "medium" },
    { label: "High", value: "high" },
  ];

  useEffect(() => {
    let data = [...tasks];

    if (search) {
      data = data.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (status !== "all") {
      data = data.filter((item) => item.status === status);
    }

    if (priority !== "all") {
      data = data.filter((item) => item.priority === priority);
    }

    if (assignee) {
      data = data.filter((item) =>
        item.assignee.toLowerCase().includes(assignee.toLowerCase())
      );
    }

    setFilteredTasks(data);
  }, [search, status, priority, assignee, tasks]);

  const handleAddTask = () => {
    const newTask = {
      id: isEdit ? editTaskId : Date.now(),
      task: taskTitle,
      description,
      assignee,
      dueDate,
      priority,
      status,
    };

    if (isEdit) {
      setTasks((prev) =>
        prev.map((item) => (item.id === editTaskId ? newTask : item))
      );
    } else {
      setTasks((prev) => [...prev, newTask]);
    }

    handleClosePopup();
  };

  const handleClearFilters = () => {
    setSearch("");
    setStatus("all");
    setPriority("all");
    setAssignee("");
  };

  const showClearBtn =
    search || status !== "all" || priority !== "all" || assignee;

  const handleEdit = (row) => {
    setIsEdit(true);
    setEditTaskId(row.id);
    setTaskTitle(row.title);
    setDescription(row.description);
    setAssignee(row.assignee);
    setDueDate(row.dueDate);
    setPriority(row.priority);
    setStatus(row.status);
    setOpenPopup(true);
  };

  const handleClosePopup = () => {
    setOpenPopup(false);
    setIsEdit(false);
    setEditTaskId(null);
    setTaskTitle("");
    setDescription("");
    setAssignee("");
    setDueDate("");
    setPriority("all");
    setStatus("all");
  };

  return (
    <div className="main-page">
      <NormalTaskHeader handleNewTask={() => setOpenPopup(true)} />

      <NormalTaskBody
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        statusData={statusData}
        priority={priority}
        setPriority={setPriority}
        priorityData={priorityData}
        assignee={assignee}
        setAssignee={setAssignee}
        handleClearFilters={handleClearFilters}
        showClearBtn={showClearBtn}
      />

      <Table
        columns={normalTaskColumn}
        dataSource={filteredTasks}
        onEdit={handleEdit}
        onDelete={(row) =>
          setTasks((prev) => prev.filter((item) => item.id !== row.id))
        }
      />

      <Popup
        open={openPopup}
        onClose={handleClosePopup}
        title={isEdit ? "Edit New Task" : "New Task"}
        width="lg"
        body={
          <div className="task-form">
            <TextField
              label="Task Title"
              required
              placeholder="e.g., Reach out to tech blogs"
              value={taskTitle}
              onChange={setTaskTitle}
            />

            <TextField
              label="Description"
              placeholder="description"
              value={description}
              onChange={setDescription}
            />
            <div className="form-row">
              <TextField
                label="Assignee"
                placeholder="John Doe"
                value={assignee}
                onChange={setAssignee}
              />
              <DateField
                label="Due Date"
                value={dueDate}
                onChange={setDueDate}
              />
            </div>

            <div className="form-row">
              <Dropdown
                value={priority}
                onChange={setPriority}
                options={priorityData}
                label="Priority"
              />
              <Dropdown
                value={status}
                onChange={setStatus}
                options={statusData}
                label="Status"
              />
            </div>
          </div>
        }
        footer={
          <>
            <Button label="Cancel" onClick={handleClosePopup} />
            <Button
              label={isEdit ? "Update Task" : "Create Task"}
              onClick={handleAddTask}
            />
          </>
        }
      />
    </div>
  );
};

export default NormalTasks;
