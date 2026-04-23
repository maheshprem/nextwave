export const metrics = [
  { label: "Revenue", value: "₹1,20,000", delta: "+12.5%", helper: "from last month" },
  { label: "Expenses", value: "₹80,000", delta: "-8.2%", helper: "from last month" },
  { label: "Profit", value: "₹40,000", delta: "+15.8%", helper: "from last month" },
  { label: "Bank Balance", value: "₹1,32,000", delta: "Updated", helper: "2 hrs ago" },
];

export const cashflow = [
  { day: "1 Apr", inflow: 32000, outflow: -48000, net: -16000 },
  { day: "4 Apr", inflow: 36000, outflow: -22000, net: 14000 },
  { day: "7 Apr", inflow: 18000, outflow: -14000, net: 4000 },
  { day: "10 Apr", inflow: 45000, outflow: -18000, net: 27000 },
  { day: "13 Apr", inflow: 39000, outflow: -12000, net: 27000 },
  { day: "16 Apr", inflow: 16000, outflow: -34000, net: -18000 },
  { day: "19 Apr", inflow: 42000, outflow: -10000, net: 32000 },
  { day: "22 Apr", inflow: 28000, outflow: -13000, net: 15000 },
  { day: "25 Apr", inflow: 40000, outflow: -36000, net: 4000 },
  { day: "30 Apr", inflow: 36000, outflow: -8000, net: 28000 },
];

export const tasks = [
  { title: "5 invoices overdue", amount: "₹45,000 from 5 clients" },
  { title: "3 bills to pay", amount: "₹20,000 total" },
  { title: "2 receipts to categorize", amount: "Requires review" },
  { title: "Bank account needs review", amount: "Last sync 6 hours ago" },
];

export const dashboardInsights = [
  { title: "Predicted runway", value: "13.2 months", helper: "Assuming current burn rate" },
  { title: "Collections efficiency", value: "84%", helper: "Invoices paid within 10 days" },
  { title: "Top growth account", value: "ABC Pvt. Ltd.", helper: "+32% MoM billed value" },
];

export const invoiceSummary = {
  id: "INV-002",
  customer: "XYZ Solutions",
  email: "xyz@example.com",
  amount: "₹5,000",
  dueDate: "28 Apr 2024",
  subtotal: "₹4,500",
  tax: "₹810",
  total: "₹5,000",
  amountPaid: "₹0",
  amountDue: "₹5,000",
};

export const invoices = [
  { id: "INV-001", customer: "ABC Pvt. Ltd.", issueDate: "20 Apr 2024", dueDate: "30 Apr 2024", amount: "₹10,000", status: "Paid" },
  { id: "INV-002", customer: "XYZ Solutions", issueDate: "18 Apr 2024", dueDate: "28 Apr 2024", amount: "₹5,000", status: "Due" },
  { id: "INV-003", customer: "Acme Corp.", issueDate: "15 Apr 2024", dueDate: "25 Apr 2024", amount: "₹7,500", status: "Sent" },
  { id: "INV-004", customer: "TechnoSoft", issueDate: "10 Apr 2024", dueDate: "20 Apr 2024", amount: "₹12,000", status: "Overdue" },
  { id: "INV-005", customer: "Future Systems", issueDate: "08 Apr 2024", dueDate: "18 Apr 2024", amount: "₹8,500", status: "Paid" },
];

export const estimates = [
  { id: "EST-019", customer: "Bright Labs", createdAt: "22 Apr 2024", amount: "₹18,000", status: "Draft" },
  { id: "EST-018", customer: "Acme Corp.", createdAt: "19 Apr 2024", amount: "₹28,500", status: "Sent" },
  { id: "EST-017", customer: "Pixel Peak", createdAt: "16 Apr 2024", amount: "₹12,500", status: "Approved" },
  { id: "EST-016", customer: "Nova Foods", createdAt: "13 Apr 2024", amount: "₹8,400", status: "Expired" },
];

export const transactions = [
  { date: "22 Apr 2024", description: "Amazon India", category: "Office Expenses", account: "Business Bank", amount: "-₹2,000", status: "Auto-categorized" },
  { date: "21 Apr 2024", description: "Payment from ABC Pvt. Ltd.", category: "Sales Income", account: "Business Bank", amount: "+₹10,000", status: "Matched" },
  { date: "20 Apr 2024", description: "Uber", category: "Travel Expenses", account: "Business Bank", amount: "-₹560", status: "Auto-categorized" },
  { date: "19 Apr 2024", description: "Electricity Bill", category: "Utilities", account: "Business Bank", amount: "-₹1,200", status: "Auto-categorized" },
  { date: "18 Apr 2024", description: "Payment to TechnoSoft", category: "Rent Expense", account: "Business Bank", amount: "-₹12,000", status: "Matched" },
  { date: "17 Apr 2024", description: "Tata Power", category: "Utilities", account: "Business Bank", amount: "-₹1,150", status: "Auto-categorized" },
  { date: "16 Apr 2024", description: "Interest Earned", category: "Other Income", account: "Business Bank", amount: "+₹150", status: "Auto-categorized" },
];

export const customers = [
  {
    name: "ABC Pvt. Ltd.",
    email: "abc@example.com",
    phone: "+91 98765 43210",
    website: "https://abc.example.com",
    address: ["ABC Pvt. Ltd.", "JP Nagar 4th Block", "Bengaluru, Karnataka 560041", "India"],
    currency: "INR",
    primaryContactName: "Neha Verma",
    primaryContactRole: "Finance Lead",
    secondaryContactName: "Arjun Rao",
    secondaryContactRole: "Procurement Manager",
    secondaryContactPhone: "+91 90001 22110",
    secondaryContactEmail: "arjun@abc.example.com",
    notes: "Prefers PDF invoices and GST breakup on each line item.",
    openInvoices: 1,
    lifetimeValue: "₹2.4L",
    segment: "Retainer",
  },
  {
    name: "XYZ Solutions",
    email: "xyz@example.com",
    phone: "+91 99887 76655",
    website: "https://xyzsolutions.example.com",
    address: ["XYZ Solutions", "Koramangala", "Bengaluru, Karnataka 560034", "India"],
    currency: "INR",
    primaryContactName: "Vikram Mehta",
    primaryContactRole: "Founder",
    secondaryContactName: "Sana Joseph",
    secondaryContactRole: "Accounts Executive",
    secondaryContactPhone: "+91 98888 76543",
    secondaryContactEmail: "sana@xyzsolutions.example.com",
    notes: "Usually pays within 7 days.",
    openInvoices: 2,
    lifetimeValue: "₹1.1L",
    segment: "Agency",
  },
  {
    name: "Acme Corp.",
    email: "accounts@acme.com",
    phone: "+91 90000 12345",
    website: "https://acme.example.com",
    address: ["Acme Corp.", "Jayanagar 4th T Block", "Bengaluru, Karnataka 560041", "India"],
    currency: "INR",
    primaryContactName: "Maya Iyer",
    primaryContactRole: "Accounts Lead",
    secondaryContactName: "Rahul Sen",
    secondaryContactRole: "Operations Partner",
    secondaryContactPhone: "+91 99000 11223",
    secondaryContactEmail: "rahul@acme.example.com",
    notes: "Requires PO references on enterprise invoices.",
    openInvoices: 1,
    lifetimeValue: "₹4.3L",
    segment: "Enterprise",
  },
  {
    name: "Bright Labs",
    email: "finance@brightlabs.com",
    phone: "+91 91234 56789",
    website: "https://brightlabs.example.com",
    address: ["Bright Labs", "HSR Layout", "Bengaluru, Karnataka 560102", "India"],
    currency: "USD",
    primaryContactName: "Sara Kim",
    primaryContactRole: "Ops Manager",
    secondaryContactName: "Amit Das",
    secondaryContactRole: "Finance Associate",
    secondaryContactPhone: "+91 91230 11123",
    secondaryContactEmail: "amit@brightlabs.example.com",
    notes: "Prefers USD billing converted from INR quote.",
    openInvoices: 0,
    lifetimeValue: "₹78K",
    segment: "Startup",
  },
];

export const itemMaster = [
  {
    code: "ITEM-001",
    name: "Computer",
    description: "As per PO\nPer month for 12 months - Month 5",
    unitPrice: 100000,
    defaultGstRate: 18,
    defaultDiscountRate: 0,
  },
  {
    code: "ITEM-002",
    name: "Infra Maintenance",
    description: "Weekly service visits\nPer month",
    unitPrice: 5000,
    defaultGstRate: 18,
    defaultDiscountRate: 0,
  },
  {
    code: "ITEM-003",
    name: "Priority Support",
    description: "Business hours response SLA with advisory support",
    unitPrice: 15000,
    defaultGstRate: 18,
    defaultDiscountRate: 5,
  },
  {
    code: "ITEM-004",
    name: "Product Strategy Workshop",
    description: "Cross-functional workshop with roadmap recommendations",
    unitPrice: 25000,
    defaultGstRate: 18,
    defaultDiscountRate: 0,
  },
];

export const bills = [
  { id: "BILL-204", vendor: "AWS India", dueDate: "25 Apr 2024", amount: "₹18,600", status: "Due" },
  { id: "BILL-203", vendor: "Figma", dueDate: "24 Apr 2024", amount: "₹4,300", status: "Scheduled" },
  { id: "BILL-202", vendor: "Notion", dueDate: "21 Apr 2024", amount: "₹1,600", status: "Paid" },
  { id: "BILL-201", vendor: "Office Rent", dueDate: "20 Apr 2024", amount: "₹12,000", status: "Overdue" },
];

export const vendors = [
  { name: "AWS India", category: "Infrastructure", spend: "₹86,000", paymentTerms: "Net 15" },
  { name: "Figma", category: "Software", spend: "₹12,900", paymentTerms: "Card auto-pay" },
  { name: "Office Rent", category: "Operations", spend: "₹1,44,000", paymentTerms: "Monthly" },
  { name: "Pixel Print", category: "Printing", spend: "₹22,400", paymentTerms: "Net 30" },
];

export const accounts = [
  { code: "1001", name: "Business Bank", type: "Asset", balance: "₹1,32,000" },
  { code: "1105", name: "Accounts Receivable", type: "Asset", balance: "₹45,000" },
  { code: "2001", name: "Accounts Payable", type: "Liability", balance: "₹20,000" },
  { code: "4001", name: "Consulting Revenue", type: "Income", balance: "₹6,90,000" },
  { code: "5003", name: "Office Expenses", type: "Expense", balance: "₹74,000" },
];

export const reconciliations = [
  { account: "Business Bank", period: "Apr 2024", matched: "112 / 118", difference: "₹1,240", status: "Needs review" },
  { account: "Credit Card", period: "Apr 2024", matched: "38 / 38", difference: "₹0", status: "Complete" },
  { account: "Petty Cash", period: "Apr 2024", matched: "9 / 12", difference: "₹450", status: "In progress" },
];

export const reportCards = [
  { title: "Profit & Loss", period: "Apr 2024", value: "Net Profit ₹40,000" },
  { title: "Balance Sheet", period: "Apr 2024", value: "Net Assets ₹1,57,000" },
  { title: "Cash Flow", period: "Apr 2024", value: "Positive trend +₹28,000" },
  { title: "Aging Report", period: "Apr 2024", value: "2 invoices beyond 15 days" },
];

export const payrollRuns = [
  { period: "Apr 2024", employees: 12, gross: "₹2,84,000", tax: "₹36,000", status: "Scheduled" },
  { period: "Mar 2024", employees: 12, gross: "₹2,76,000", tax: "₹35,400", status: "Processed" },
];

export const employees = [
  { name: "Aarav Sharma", role: "Operations Manager", salary: "₹48,000", status: "Active" },
  { name: "Maya Iyer", role: "Finance Executive", salary: "₹42,000", status: "Active" },
  { name: "Rohan Das", role: "Designer", salary: "₹38,000", status: "On Leave" },
];

export const contacts = [
  { name: "Neha Verma", company: "ABC Pvt. Ltd.", role: "Finance Lead", email: "neha@abc.com" },
  { name: "Vikram Mehta", company: "XYZ Solutions", role: "Founder", email: "vikram@xyz.com" },
  { name: "Sara Kim", company: "Bright Labs", role: "Ops Manager", email: "sara@brightlabs.com" },
];

export const settingsGroups = [
  { title: "Business Profile", detail: "Acme Corp. India · GSTIN configured · INR base currency" },
  { title: "Taxes", detail: "18% GST default applied to service invoices" },
  { title: "Integrations", detail: "Business Bank, Razorpay and Slack are connected" },
  { title: "Automation Rules", detail: "Receipts auto-categorized and reminders sent after 3 days" },
];

export const invoiceLineItems = [
  { item: "Design retainer", qty: 1, rate: "₹4,000", amount: "₹4,000" },
  { item: "Product strategy workshop", qty: 2, rate: "₹2,500", amount: "₹5,000" },
  { item: "Priority support", qty: 1, rate: "₹1,500", amount: "₹1,500" },
];
