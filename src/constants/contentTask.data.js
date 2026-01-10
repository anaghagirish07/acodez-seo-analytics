
export const contentTaskColumn = [
  {
    title: "Title",
    dataIndex: "task",
    key: "task",
    width: "25%",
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
    title: "Word Count",
    dataIndex: "wordCount",
    key: "wordCount",
    type: "wordCount",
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


export const contentTaskData = [
  {
    task: "Reach out to tech blogs for guest posting",
    assignee: "John Doe",
    dueDate: "1/15/2026",
    wordCount: "300",
    priority: "high",
    status: "in-progress",
    subtasks: "2/3",
    tags: ["outreach", "guest-post"],
  },
  {
    task: "Reach out to tech blogs for guest posting",
    assignee: "John Doe",
    dueDate: "1/15/2026",
    wordCount: "300",
    priority: "high",
    status: "in-progress",
    subtasks: "2/3",
    tags: ["outreach", "guest-post"],
  },
];
