import React, { useEffect, useState } from "react";
import "./contentTaskManager.css";
import ContentTaskHeader from "./Shared/ContentTaskHeader";
import ContentTaskBody from "./Shared/ContentTaskBody";
import {
  contentTaskColumn,
  contentTaskData,
} from "../../constants/contentTask.data";
import Table from "../../components/Table/Table";
import Popup from "../../components/Popup/Popup";
import TextField from "../../components/Textfield/Textfield";
import DateField from "../../components/DateField/DateField";
import Dropdown from "../../components/Dropdown/Dropdown";
import Button from "../../components/Button/Button";

const ContentTasks = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [assignee, setAssignee] = useState("");

  const [openPopup, setOpenPopup] = useState(false);

  const [taskTitle, setTaskTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [tag, setTag] = useState("");
  const [subTask, setSubTask] = useState("");
  const [wordCount, setWordCount] = useState("");

  const [tasks, setTasks] = useState(contentTaskData);
  const [filteredTasks, setFilteredTasks] = useState(contentTaskData);

  const [isEdit, setIsEdit] = useState(false);
  const [editTaskId, setEditTaskId] = useState(null);

  const statusData = [
    { label: "All Status", value: "all" },
    { label: "Draft", value: "draft" },
    { label: "In Review", value: "in-review" },
    { label: "Published", value: "published" },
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
      wordCount,
      assignee,
      dueDate,
      priority,
      status,
      tag,
      subTask,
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

  const handleClosePopup = () => {
    setOpenPopup(false);
    setIsEdit(false);
    setEditTaskId(null);

    setTaskTitle("");
    setWordCount("");
    setAssignee("");
    setDueDate("");
    setPriority("all");
    setStatus("all");
    setTag("");
    setSubTask("");
  };

  const handleEdit = (row) => {
    setIsEdit(true);
    setEditTaskId(row.id);
    setTaskTitle(row.title);
    setWordCount(row.wordCount);
    setAssignee(row.assignee);
    setDueDate(row.dueDate);
    setPriority(row.priority);
    setStatus(row.status);
    setTag(row.tag);
    setSubTask(row.subTask);
    setOpenPopup(true);
  };
  return (
    <div className="main-page">
      <ContentTaskHeader handleNewTask={() => setOpenPopup(true)} />
      <ContentTaskBody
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
        columns={contentTaskColumn}
        dataSource={filteredTasks}
        onEdit={handleEdit}
        onDelete={(row) =>
          setTasks((prev) => prev.filter((item) => item.id !== row.id))
        }
      />

      <Popup
        open={openPopup}
        onClose={handleClosePopup}
        title={isEdit ? "Edit Content Task" : "New Content Task"}
        width="lg"
        body={
          <div className="task-form">
            <TextField
              label="Content Title"
              required
              placeholder="e.g., Reach out to tech blogs"
              value={taskTitle}
              onChange={setTaskTitle}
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

            <TextField
              label="Tags"
              placeholder="Add a tag"
              value={tag}
              onChange={setTag}
            />

            <TextField
              label="Subtasks"
              placeholder="Add a subtask"
              value={subTask}
              onChange={setSubTask}
            />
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

export default ContentTasks;
