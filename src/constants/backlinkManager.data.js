
export const backlinkColumns = [
  {
    title: "Task",
    dataIndex: "task",
    key: "task",
    width: "25%",
  },
  {
    title: "URL",
    dataIndex: "targetUrl",
    key: "targetUrl",
    type: "link",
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
  {
    title: "Subtasks",
    dataIndex: "subtasks",
    key: "subtasks",
  },
  {
    title: "Tags",
    dataIndex: "tag",
    key: "tag",
    type: "tag",
  },
];


export const backlinkTableData = [
  {
    task: "Reach out to tech blogs for guest posting",
    targetUrl: "https://techblog.example.com",
    assignee: "John Doe",
    dueDate: "1/15/2026",
    priority: "high",
    status: "in-progress",
    subtasks: "2/3",
    tags: ["outreach", "guest-post"],
  },
  {
    task: "Fix broken backlinks from partner sites",
    targetUrl: "https://partner.example.com",
    assignee: "Jane Smith",
    dueDate: "1/10/2026",
    priority: "medium",
    status: "todo",
    subtasks: "0/2",
    tags: ["maintenance", "technical"],
  },
];
