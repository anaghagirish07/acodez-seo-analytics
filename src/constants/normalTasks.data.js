export const normalTaskColumn = [
  {
    title: "Task",
    dataIndex: "task",
    key: "task",
    width: "25%",
  },
  {
    title: "Description",
    dataIndex: "description",
    key: "description",
    width: "25%",
  },
    {
    title: "group",
    dataIndex: "group",
    key: "group",
  }, 
  {
    title: "Assignee",
    dataIndex: "assignee",
    key: "assignee",
    type: "user",
  },
  {
    title: "Due Date",
    dataIndex: "dueDate",
    key: "dueDate",
    type: "date",
  },
  {
    title: "Priority",
    dataIndex: "priority",
    key: "priority",
    type: "badge",
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    type: "badge",
  },
];

export const normalTaskTableData = [
  {
    task: "Reach out to tech blogs for guest posting",
    description: "jkkhdf",
    group:"abc",
    assignee: "John Doe",
    dueDate: "1/15/2026",
    priority: "high",
    status: "in-progress",
  },
  {
    task: "Reach out to tech blogs for guest posting",
    description: "nbfbjdaf",
    group:"abc",
    assignee: "John Doe",
    dueDate: "1/15/2026",
    priority: "high",
    status: "in-progress",
  },
];
