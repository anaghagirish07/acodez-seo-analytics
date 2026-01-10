export const trafficData = [
  { month: "Jan", organic: 4000, paid: 2500 },
  { month: "Feb", organic: 3000, paid: 1500 },
  { month: "Mar", organic: 10000, paid: 2000 },
  { month: "Apr", organic: 4000, paid: 2800 },
  { month: "May", organic: 4800, paid: 2000 },
  { month: "Jun", organic: 3800, paid: 2300 },
  { month: "Jul", organic: 4200, paid: 3300 },
];

export const keywordTrendData = [
  { week: "Week 1", rankings: 120 },
  { week: "Week 2", rankings: 135 },
  { week: "Week 3", rankings: 150 },
  { week: "Week 4", rankings: 165 },
];

export const backlinkData = [
  { day: "Mon", links: 12 },
  { day: "Tue", links: 18 },
  { day: "Wed", links: 15 },
  { day: "Thu", links: 25 },
  { day: "Fri", links: 22 },
  { day: "Sat", links: 17 },
  { day: "Sun", links: 20 },
];

export const keywordTableColumns = [
  {
    title: "Keyword",
    dataIndex: "keyword",
    key: "keyword",
  },
  {
    title: "Position",
    dataIndex: "position",
    key: "position",
  },
  {
    title: "Change",
    dataIndex: "change",
    key: "change",
    type: "change",
  },
  {
    title: "Traffic",
    dataIndex: "traffic",
    key: "traffic",
  },
  {
    title: "Difficulty",
    dataIndex: "difficulty",
    key: "difficulty",
    type: "badge",
  },
];

export const keywordTableData = [
  {
    keyword: "digital marketing",
    position: "#3",
    change: { type: "up", value: 2 },
    traffic: "1,250",
    difficulty: "high",
  },
  {
    keyword: "seo tools",
    position: "#5",
    change: { type: "down", value: 1 },
    traffic: "890",
    difficulty: "medium",
  },
  {
    keyword: "link building",
    position: "#12",
    change: null,
    traffic: "580",
    difficulty: "low",
  },
];
