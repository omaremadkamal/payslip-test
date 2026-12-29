import { fromNet } from "./payroll";

/** Sample data from the Figma screens. Replace with API calls. */
export type EmployeeStatus = "Active" | "Resigned" | "Terminated";

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: EmployeeStatus;
  role: string;
  department: string;
  salary: number;
  salaryType: "Net" | "Gross";
  joinDate: string; // yyyy-mm-dd
  insuranceNumber: string;
}

export interface PayLine {
  employeeId: string;
  gross: number;
  net: number;
  tax: number;
  insEmp: number;
  insComp: number;
}

type Row = [string, string, EmployeeStatus, string, string, number, string];

const listed: Row[] = [
  ["Ahmed Hassan", "ahmed.h@dliver.io", "Active", "Senior Developer", "Engineering", 25000, "2023-01-15"],
  ["Sara Mohamed", "sara.m@dliver.io", "Active", "Product Designer", "Product", 18500, "2023-03-01"],
  ["Nour El-Din", "nour@dliver.io", "Resigned", "HR Specialist", "Human Resources", 12000, "2022-06-10"],
  ["Omar Khaled", "omar.k@dliver.io", "Terminated", "Sales Executive", "Sales", 14000, "2023-02-12"],
  ["Laila Samir", "laila.s@dliver.io", "Active", "Marketing Manager", "Marketing", 30000, "2021-05-10"],
  ["Youssef Adel", "youssef.a@dliver.io", "Active", "Backend Engineer", "Engineering", 22000, "2023-08-01"],
  ["Huda Nabil", "huda.n@dliver.io", "Active", "Content Writer", "Marketing", 10000, "2023-09-15"],
  ["Mostafa Tarek", "mostafa.t@dliver.io", "Resigned", "Accountant", "Finance", 16000, "2021-01-10"],
  ["Dina Reda", "dina.r@dliver.io", "Active", "Office Manager", "Administration", 11000, "2022-11-05"],
  ["Karim Ezz", "karim.e@dliver.io", "Active", "Legal Counsel", "Legal", 28000, "2023-12-01"],
];

// name, email, department, gross, net, tax, employee insurance, company insurance
const runRows: [string, string, string, number, number, number, number, number][] = [
  ["Ahmed Mohamed", "ahmed@example.com", "Engineering", 15000, 12450, 900, 1650, 2812],
  ["Sarah Mahmoud", "sarah@example.com", "Product", 18500, 15200, 1465, 1835, 3468],
  ["Mohamed Ahmed", "mohamed@example.com", "Marketing", 12000, 10100, 580, 1320, 2250],
  ["Omar Sherif", "omar@example.com", "Sales", 8000, 6950, 170, 880, 1500],
  ["Laila Nour", "laila@example.com", "HR", 14000, 11680, 780, 1540, 2625],
  ["Karim Youssef", "karim@example.com", "Engineering", 22000, 17800, 2200, 2000, 4125],
  ["Farah Ali", "farah@example.com", "Operations", 9500, 8150, 305, 1045, 1781],
  ["Hassan Mostafa", "hassan@example.com", "Product", 16000, 13250, 1050, 1700, 3000],
  ["Nada Elsayed", "nada@example.com", "Marketing", 11500, 9700, 535, 1265, 2156],
  ["Ibrahim Salem", "ibrahim@example.com", "Engineering", 19000, 15600, 1550, 1850, 3562],
  ["Yasmine Tarek", "yasmine@example.com", "Sales", 7500, 6550, 125, 825, 1406],
  ["Khaled Hassan", "khaled@example.com", "Engineering", 25000, 19900, 2850, 2250, 4687],
  ["Rana Omar", "rana@example.com", "Product", 17000, 14000, 1300, 1700, 3187],
  ["Mazen Zaki", "mazen@example.com", "Operations", 10000, 8550, 350, 1100, 1875],
  ["Dina Hamdy", "dina@example.com", "Marketing", 13000, 10950, 620, 1430, 2437],
];

const more: Row[] = [
  ["Aya Fathy", "aya.f@dliver.io", "Active", "QA Engineer", "Engineering", 15500, "2024-02-04"],
  ["Tamer Saad", "tamer.s@dliver.io", "Active", "Operations Lead", "Operations", 21000, "2021-10-17"],
  ["Mariam Lotfy", "mariam.l@dliver.io", "Active", "Recruiter", "Human Resources", 12500, "2024-04-21"],
  ["Hany Magdy", "hany.m@dliver.io", "Active", "Data Analyst", "Product", 17500, "2023-07-09"],
  ["Salma Ashraf", "salma.a@dliver.io", "Active", "Support Agent", "Operations", 9000, "2024-09-01"],
  ["Wael Nasser", "wael.n@dliver.io", "Active", "Sales Manager", "Sales", 24000, "2022-03-13"],
  ["Reem Gamal", "reem.g@dliver.io", "Active", "Financial Analyst", "Finance", 16500, "2023-05-28"],
];

const runRoles: Record<string, string> = {
  Engineering: "Software Engineer",
  Product: "Product Specialist",
  Marketing: "Marketing Specialist",
  Sales: "Sales Representative",
  HR: "HR Specialist",
  Operations: "Operations Specialist",
};

const all: Row[] = [
  ...listed,
  ...runRows.map(
    (r): Row => [r[0], r[1], "Active", runRoles[r[2]], r[2], r[4], "2024-01-07"],
  ),
  ...more,
];

export const sampleEmployees: Employee[] = all.map((r, i) => ({
  id: `EMP-2023-${String(i + 1).padStart(3, "0")}`,
  name: r[0],
  email: r[1],
  phone: "+20 123 456 7890",
  status: r[2],
  role: r[3],
  department: r[4],
  salary: r[5],
  salaryType: "Net",
  joinDate: r[6],
  insuranceNumber: String(12345678 + i),
}));

const designLines = new Map(runRows.map((r) => [r[1], r]));

export function payLine(e: Employee): PayLine {
  const d = designLines.get(e.email);
  if (d && d[4] === e.salary && e.salaryType === "Net")
    return { employeeId: e.id, gross: d[3], net: d[4], tax: d[5], insEmp: d[6], insComp: d[7] };
  const b = fromNet(e.salary);
  return {
    employeeId: e.id,
    gross: Math.round(b.gross),
    net: Math.round(b.net),
    tax: Math.round(b.tax),
    insEmp: Math.round(b.employeeInsurance),
    insComp: Math.round(b.companyInsurance),
  };
}

export interface Payslip {
  id: string;
  employeeId: string;
  name: string;
  role: string;
  department: string;
  joinDate: string;
  net: number;
  month: string;
  date: string;
  status: "Sent" | "Draft";
}

export const samplePayslips: Payslip[] = sampleEmployees.map((e, i) => ({
  id: `PS-2025-DEC-${String(i + 1).padStart(3, "0")}`,
  employeeId: e.id,
  name: e.name,
  role: e.role,
  department: e.department,
  joinDate: e.joinDate,
  net: e.salary,
  month: "December 2025",
  date: "2025-12-28",
  status: "Sent",
}));

export interface PayrollRun {
  id: string;
  name: string;
  period: string;
  status: "Completed" | "Draft";
  employeeIds: string[];
  /** Headcount and cost shown for runs that are already finalised. */
  headcount?: number;
  cost?: number;
  runDate?: string;
  note?: string;
}

export const sampleRuns: PayrollRun[] = [
  {
    id: "RUN-2025-12",
    name: "December 2025 Payroll",
    period: "Dec 01 - Dec 31, 2025",
    status: "Completed",
    employeeIds: [],
    headcount: 32,
    cost: 216500,
    runDate: "2025-12-28",
  },
  {
    id: "RUN-2026-01",
    name: "January 2026 Payroll",
    period: "Jan 01 - Jan 31, 2026",
    status: "Draft",
    employeeIds: [
      ...sampleEmployees.slice(10, 25),
      ...sampleEmployees.slice(0, 10),
      ...sampleEmployees.slice(25),
    ].map((e) => e.id),
  },
];

export interface Member {
  email: string;
  name: string;
  jobTitle: string;
  permissions: string[];
  status: "Active" | "Invited";
  lastActive: string;
  owner?: boolean;
}

export const sampleMembers: Member[] = [
  { email: "abdelrahman@dliver.io", name: "Abdelrahman", jobTitle: "General Manager", permissions: ["Full Access"], status: "Active", lastActive: "Now", owner: true },
  { email: "sarah.k@dliver.io", name: "Sarah Kamal", jobTitle: "HR Manager", permissions: ["Manage Employees", "Finalize Payroll"], status: "Active", lastActive: "2 hours ago" },
  { email: "m.omar@financials.com", name: "Mohamed Omar", jobTitle: "External Accountant", permissions: ["View Reports", "Access Payslips"], status: "Invited", lastActive: "-" },
];

export const ALL_PERMISSIONS = [
  "Add New Employees",
  "Manage Employee Details",
  "Remove Employee Records",
  "Prepare Draft Payroll",
  "Finalize & Run Payroll",
  "View & Download Payslips",
  "Send Payslips",
  "Access & Export Reports",
  "Manage Company Profile",
];

export function initials(name: string) {
  if (name === "Abdelrahman") return "AW";
  const parts = name.replace(/[^\p{L}\s-]/gu, "").split(/[\s-]+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase();
}

export function formatDate(iso: string, locale: "en" | "ar" = "en") {
  if (!iso) return "-";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(
    locale === "ar" ? "ar-EG-u-nu-latn" : "en-US",
    { timeZone: "UTC", month: locale === "ar" ? "long" : "short", day: "2-digit", year: "numeric" },
  );
}
