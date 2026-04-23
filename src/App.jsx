import {
  Bell,
  ChartNoAxesCombined,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cog,
  CreditCard,
  FileText,
  LayoutDashboard,
  MoreVertical,
  PanelRightOpen,
  Plus,
  ReceiptIndianRupee,
  Search,
  Settings,
  ShoppingCart,
  Trash2,
  Users,
  Wallet,
} from "lucide-react";
import { NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import {
  accounts,
  bills,
  cashflow,
  contacts,
  customers,
  dashboardInsights,
  employees,
  estimates,
  invoices as initialInvoices,
  itemMaster,
  metrics,
  payrollRuns,
  reconciliations,
  reportCards,
  settingsGroups,
  tasks,
  transactions,
  vendors,
} from "./lib/mock-data";
import { Badge, Button, Card, Input, Modal, Select } from "./components/ui";

const businessProfile = {
  name: "Ellipsonic India Solutions Pvt Ltd",
  legal: "CIN: U72900KA2016PTC097041 | GSTIN/UIN: 29AAECE4367R1ZT",
  address: [
    "No 22, 1st Floor, Dr Puneeth Raj Kumar Road, 15th Cross, JP Nagar 4th Phase",
    "Bengaluru, Karnataka 560078",
    "India",
  ],
  phone: "8073365724",
  website: "www.ellipsonic.com",
};

const bankDetails = [
  "Ellipsonic India Solutions Pvt Ltd",
  "Bank Name : HDFC BANK",
  "A/c No. : 50200024454132",
  "Branch & IFS Code : KR Road & HDFC0000875",
];

const defaultLineItems = [
  {
    itemCode: "ITEM-001",
    title: "Computer",
    description: "As per PO\nPer month for 12 months - Month 5",
    quantity: 1,
    price: 100000,
    gstRate: 18,
    discountRate: 0,
  },
  {
    itemCode: "ITEM-002",
    title: "Infra Maintenance",
    description: "Weekly service visits\nPer month",
    quantity: 1,
    price: 5000,
    gstRate: 18,
    discountRate: 0,
  },
];

const navSections = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  {
    label: "Sales",
    icon: ShoppingCart,
    items: [
      { label: "Invoices", href: "/invoices" },
      { label: "Estimates", href: "/estimates" },
      { label: "Customers", href: "/customers" },
    ],
  },
  {
    label: "Purchases",
    icon: CreditCard,
    items: [
      { label: "Bills", href: "/bills" },
      { label: "Vendors", href: "/vendors" },
    ],
  },
  {
    label: "Accounting",
    icon: ReceiptIndianRupee,
    items: [
      { label: "Transactions", href: "/transactions" },
      { label: "Chart of Accounts", href: "/chart-of-accounts" },
      { label: "Reconciliation", href: "/reconciliation" },
    ],
  },
  { label: "Reports", icon: ChartNoAxesCombined, href: "/reports" },
  { label: "Payroll", icon: Wallet, href: "/payroll" },
  { label: "Contacts", icon: Users, href: "/contacts" },
  { label: "Settings", icon: Settings, href: "/settings" },
];

function currency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(value);
}

function humanDate(dateString) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateString));
}

function shortDate(dateString) {
  return new Intl.DateTimeFormat("en-GB").format(new Date(dateString));
}

function createCustomerFromDraft(draft) {
  return {
    name: draft.customerName,
    email: draft.customerEmail,
    phone: draft.customerPhone,
    website: draft.customerWebsite,
    address: draft.customerAddress,
    currency: draft.customerCurrency,
    primaryContactName: draft.primaryContactName,
    primaryContactRole: draft.primaryContactRole,
    secondaryContactName: draft.secondaryContactName,
    secondaryContactRole: draft.secondaryContactRole,
    secondaryContactPhone: draft.secondaryContactPhone,
    secondaryContactEmail: draft.secondaryContactEmail,
    notes: draft.customerNotes || "",
    openInvoices: 0,
    lifetimeValue: "₹0",
    segment: "Custom",
  };
}

function createLineItemFromMaster(item) {
  return {
    itemCode: item.code,
    title: item.name,
    description: item.description,
    quantity: 1,
    price: item.unitPrice,
    gstRate: item.defaultGstRate,
    discountRate: item.defaultDiscountRate,
  };
}

function createInvoiceFromRecord(record, index = 0) {
  const customer = customers.find((entry) => entry.name === record.customer) ?? customers[0];
  const lineItems = defaultLineItems.map((item) => ({ ...item }));
  const totals = calculateInvoiceTotals({ lineItems, amountPaid: 0 });
  const amountDue = record.status === "Paid" ? 0 : totals.total;
  return {
    id: record.id,
    customerName: customer.name,
    customerEmail: customer.email,
    customerPhone: customer.phone,
    customerWebsite: customer.website,
    customerCurrency: customer.currency,
    customerAddress: customer.address,
    primaryContactName: customer.primaryContactName,
    primaryContactRole: customer.primaryContactRole,
    secondaryContactName: customer.secondaryContactName,
    secondaryContactRole: customer.secondaryContactRole,
    secondaryContactPhone: customer.secondaryContactPhone,
    secondaryContactEmail: customer.secondaryContactEmail,
    customerNotes: customer.notes,
    issueDate: toIsoDate(record.issueDate),
    dueDate: toIsoDate(record.dueDate),
    status: record.status,
    notes: "Bank Details:",
    amountPaid: totals.total - amountDue,
    lineItems,
    businessProfile,
    bankDetails,
    createdAtIndex: index,
    previewLabel: "INVOICE",
  };
}

function toIsoDate(dateText) {
  const [day, monthText, year] = dateText.split(" ");
  const monthIndex = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].indexOf(monthText);
  return new Date(Number(year), monthIndex, Number(day)).toISOString().slice(0, 10);
}

function createBlankInvoiceDraft() {
  const customer = customers[0];
  return {
    id: `INV-${String(initialInvoices.length + 1).padStart(3, "0")}`,
    customerName: customer.name,
    customerEmail: customer.email,
    customerPhone: customer.phone,
    customerWebsite: customer.website,
    customerCurrency: customer.currency,
    customerAddress: customer.address,
    primaryContactName: customer.primaryContactName,
    primaryContactRole: customer.primaryContactRole,
    secondaryContactName: customer.secondaryContactName,
    secondaryContactRole: customer.secondaryContactRole,
    secondaryContactPhone: customer.secondaryContactPhone,
    secondaryContactEmail: customer.secondaryContactEmail,
    customerNotes: customer.notes,
    issueDate: "2024-10-07",
    dueDate: "2024-10-07",
    status: "Draft",
    notes: "Bank Details:",
    amountPaid: 0,
    lineItems: defaultLineItems.map((item) => ({ ...item })),
    businessProfile,
    bankDetails,
    previewLabel: "INVOICE",
  };
}

function calculateInvoiceTotals(invoice) {
  const lineItems = invoice.lineItems ?? [];
  const subtotal = lineItems.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const discountAmount = lineItems.reduce((sum, item) => {
    const lineSubtotal = item.quantity * item.price;
    return sum + lineSubtotal * ((item.discountRate || 0) / 100);
  }, 0);
  const taxable = subtotal - discountAmount;
  const taxAmount = lineItems.reduce((sum, item) => {
    const lineSubtotal = item.quantity * item.price;
    const lineDiscount = lineSubtotal * ((item.discountRate || 0) / 100);
    const net = lineSubtotal - lineDiscount;
    return sum + net * ((item.gstRate || 0) / 100);
  }, 0);
  const total = taxable + taxAmount;
  const amountDue = Math.max(total - invoice.amountPaid, 0);
  return { subtotal, discountAmount, taxable, taxAmount, total, amountDue };
}

function normalizeInvoice(invoice) {
  const totals = calculateInvoiceTotals(invoice);
  return { ...invoice, ...totals };
}

function downloadInvoiceDocument(invoice) {
  if (typeof window === "undefined") return;
  const doc = normalizeInvoice(invoice);
  const rows = doc.lineItems
    .map(
      (item) => `
        <tr>
          <td><strong>${item.title}</strong><br /><span>${item.description.replaceAll("\n", "<br />")}</span></td>
          <td>${item.quantity}</td>
          <td>${currency(item.price)}</td>
          <td>${item.gstRate || 0}%</td>
          <td>${item.discountRate || 0}%</td>
          <td>${currency(item.quantity * item.price)}</td>
        </tr>`,
    )
    .join("");

  const printWindow = window.open("", "_blank", "width=1100,height=900");
  if (!printWindow) return;
  printWindow.document.write(`
    <html>
      <head>
        <title>${doc.id}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 32px; color: #111827; }
          .header { display:grid; grid-template-columns: 1.3fr 320px; gap:24px; border-bottom:2px solid #e5e7eb; padding-bottom:24px; }
          .title { font-size:42px; font-weight:800; margin-bottom:12px; }
          .meta { border:1px solid #d1d5db; border-radius:14px; padding:12px 14px; margin-bottom:12px; }
          .meta.dark { background:#111827; color:white; }
          table { width:100%; border-collapse:collapse; margin-top:24px; }
          th, td { border-bottom:1px solid #e5e7eb; padding:12px 8px; text-align:left; vertical-align:top; }
          th { font-size:12px; text-transform:uppercase; color:#6b7280; }
          .totals { width:360px; margin-left:auto; margin-top:24px; }
          .totals div { display:flex; justify-content:space-between; padding:8px 0; }
          .amount-due { background:#eff6ff; border-radius:12px; padding:12px 14px; margin-top:10px; }
          .footer { display:grid; grid-template-columns:1fr 1fr; gap:28px; border-top:2px solid #e5e7eb; margin-top:24px; padding-top:24px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="title">${doc.previewLabel}</div>
            <h2>${doc.businessProfile.name}</h2>
            <p>${doc.businessProfile.legal}</p>
            ${doc.businessProfile.address.map((line) => `<p>${line}</p>`).join("")}
            <p>Mobile: ${doc.businessProfile.phone}</p>
            <p>${doc.businessProfile.website}</p>
          </div>
          <div>
            <div class="meta"><div>Invoice Number</div><strong>${doc.id}</strong></div>
            <div class="meta"><div>Invoice Date</div><strong>${humanDate(doc.issueDate)}</strong></div>
            <div class="meta"><div>Payment Due</div><strong>${humanDate(doc.dueDate)}</strong></div>
            <div class="meta dark"><div>Amount Due (INR)</div><strong>${currency(doc.amountDue)}</strong></div>
          </div>
        </div>
        <div style="margin-top:24px;">
          <div style="font-size:12px; font-weight:700; text-transform:uppercase; color:#2563eb;">Bill To</div>
          <strong>${doc.customerName}</strong>
          <p>${doc.primaryContactName || ""}${doc.primaryContactRole ? ` · ${doc.primaryContactRole}` : ""}</p>
          <p>${doc.customerEmail}</p>
          <p>${doc.customerPhone}</p>
          ${doc.customerAddress.map((line) => `<p>${line}</p>`).join("")}
        </div>
        <table>
          <thead>
            <tr><th>Items</th><th>Qty</th><th>Price</th><th>GST</th><th>Discount</th><th>Amount</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <div class="totals">
          <div><span>Subtotal</span><strong>${currency(doc.subtotal)}</strong></div>
          <div><span>Discount</span><strong>${currency(doc.discountAmount)}</strong></div>
          <div><span>GST</span><strong>${currency(doc.taxAmount)}</strong></div>
          <div><span>Total</span><strong>${currency(doc.total)}</strong></div>
          <div class="amount-due"><span>Amount Due</span><strong>${currency(doc.amountDue)}</strong></div>
        </div>
        <div class="footer">
          <div><strong>Notes / Terms</strong><p>${doc.notes}</p></div>
          <div><strong>Bank Details</strong>${doc.bankDetails.map((line) => `<p>${line}</p>`).join("")}</div>
        </div>
        <script>window.print();<\/script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

function App() {
  const [invoiceDialogOpen, setInvoiceDialogOpen] = useState(false);
  const [expenseDialogOpen, setExpenseDialogOpen] = useState(false);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [invoicePreviewOpen, setInvoicePreviewOpen] = useState(false);
  const [transactionDialogOpen, setTransactionDialogOpen] = useState(false);
  const [invoiceDraft, setInvoiceDraft] = useState(createBlankInvoiceDraft());
  const [customerRecords, setCustomerRecords] = useState(customers);
  const [itemRecords, setItemRecords] = useState(itemMaster);
  const [invoiceRecords, setInvoiceRecords] = useState(
    initialInvoices.map((record, index) => normalizeInvoice(createInvoiceFromRecord(record, index))),
  );
  const [selectedInvoice, setSelectedInvoice] = useState(
    normalizeInvoice(createInvoiceFromRecord(initialInvoices[1], 1)),
  );

  function openInvoiceBuilder(prefill = {}) {
    setInvoiceDraft((current) =>
      normalizeInvoice({
        ...createBlankInvoiceDraft(),
        ...current,
        ...prefill,
      }),
    );
    setInvoiceDialogOpen(false);
  }

  function saveInvoice(draft, status = "Sent") {
    const invoice = normalizeInvoice({ ...draft, status });
    setInvoiceRecords((current) => [invoice, ...current.filter((item) => item.id !== invoice.id)]);
    setSelectedInvoice(invoice);
    return invoice;
  }

  function addCustomer(draft) {
    const nextCustomer = createCustomerFromDraft(draft);
    setCustomerRecords((current) => {
      const filtered = current.filter((item) => item.name !== nextCustomer.name);
      return [nextCustomer, ...filtered];
    });
  }

  function addItem(item) {
    setItemRecords((current) => [item, ...current.filter((entry) => entry.code !== item.code)]);
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-shell">
        <Topbar />
        <Routes>
          <Route path="/" element={<DashboardPage onNewInvoice={() => setInvoiceDialogOpen(true)} onAddExpense={() => setExpenseDialogOpen(true)} />} />
          <Route
            path="/invoices"
            element={
              <InvoicesPage
                invoices={invoiceRecords}
                customers={customerRecords}
                selectedInvoice={selectedInvoice}
                onSelectInvoice={setSelectedInvoice}
                onNewInvoice={() => setInvoiceDialogOpen(true)}
                onViewInvoice={() => setInvoicePreviewOpen(true)}
                onRecordPayment={() => setPaymentDialogOpen(true)}
              />
            }
          />
          <Route
            path="/create-invoice"
            element={
              <CreateInvoicePage
                draft={invoiceDraft}
                onDraftChange={setInvoiceDraft}
                onSave={saveInvoice}
                customers={customerRecords}
                itemMaster={itemRecords}
                onAddCustomer={addCustomer}
                onAddItem={addItem}
                onPreview={(invoice) => {
                  setSelectedInvoice(normalizeInvoice(invoice));
                  setInvoicePreviewOpen(true);
                }}
              />
            }
          />
          <Route path="/estimates" element={<EstimatesPage onNewInvoice={() => setInvoiceDialogOpen(true)} />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/bills" element={<BillsPage onAddExpense={() => setExpenseDialogOpen(true)} />} />
          <Route path="/vendors" element={<VendorsPage />} />
          <Route path="/transactions" element={<TransactionsPage onAddTransaction={() => setTransactionDialogOpen(true)} />} />
          <Route path="/chart-of-accounts" element={<AccountsPage />} />
          <Route path="/reconciliation" element={<ReconciliationPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/payroll" element={<PayrollPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </main>

      <NewInvoiceModal open={invoiceDialogOpen} onClose={() => setInvoiceDialogOpen(false)} onOpenBuilder={openInvoiceBuilder} customers={customerRecords} />
      <ExpenseModal open={expenseDialogOpen} onClose={() => setExpenseDialogOpen(false)} />
      <PaymentModal open={paymentDialogOpen} onClose={() => setPaymentDialogOpen(false)} invoice={selectedInvoice} />
      <InvoicePreviewModal open={invoicePreviewOpen} onClose={() => setInvoicePreviewOpen(false)} invoice={selectedInvoice} />
      <TransactionModal open={transactionDialogOpen} onClose={() => setTransactionDialogOpen(false)} />
    </div>
  );
}

function Sidebar() {
  const location = useLocation();
  const [openGroup, setOpenGroup] = useState("Sales");

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-badge">
          <PanelRightOpen size={16} />
        </div>
        <div className="brand-name">Next Wave</div>
      </div>

      <nav className="nav">
        {navSections.map((section) => {
          const Icon = section.icon;
          if (section.items) {
            const expanded = openGroup === section.label;
            const activeChild = section.items.some((item) => location.pathname === item.href);
            return (
              <div className="nav-group" key={section.label}>
                <button className={`nav-item ${activeChild ? "active-parent" : ""}`} onClick={() => setOpenGroup(expanded ? "" : section.label)}>
                  <span className="nav-item-main">
                    <Icon size={16} />
                    {section.label}
                  </span>
                  <ChevronDown size={14} className={`chevron ${expanded ? "open" : ""}`} />
                </button>
                {expanded && (
                  <div className="nav-children">
                    {section.items.map((item) => (
                      <NavLink key={item.label} to={item.href} className={({ isActive }) => `nav-child ${isActive ? "active" : ""}`}>
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <NavLink key={section.label} to={section.href} className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
              <span className="nav-item-main">
                <Icon size={16} />
                {section.label}
              </span>
            </NavLink>
          );
        })}
      </nav>

      <Card className="plan-card">
        <div>
          <p className="plan-title">Pro Plan</p>
          <p className="plan-copy">Boost automation, workflows and advanced reporting.</p>
        </div>
        <Button>Upgrade</Button>
      </Card>

      <div className="profile-card">
        <div className="avatar">JS</div>
        <div>
          <strong>John Smith</strong>
          <p>Business Owner</p>
        </div>
        <ChevronRight size={16} />
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <header className="topbar">
      <div>
        <h1>Good morning, John 👋</h1>
        <p>Here&apos;s what&apos;s happening with Acme Corp.</p>
      </div>
      <div className="topbar-actions">
        <div className="search-wrap">
          <Search size={16} />
          <Input placeholder="Search anything..." />
        </div>
        <button className="icon-button">
          <Bell size={18} />
        </button>
        <button className="icon-button notification-badge">
          <Cog size={18} />
          <span>3</span>
        </button>
      </div>
    </header>
  );
}

function DashboardPage({ onNewInvoice, onAddExpense }) {
  return (
    <div className="page">
      <section className="stats-grid">
        {metrics.map((metric) => (
          <Card key={metric.label} className="stat-card">
            <p className="muted">{metric.label}</p>
            <h3>{metric.value}</h3>
            <p className="delta">{metric.delta} <span>{metric.helper}</span></p>
          </Card>
        ))}
      </section>

      <section className="content-grid">
        <Card className="chart-card">
          <div className="section-head">
            <div>
              <h3>Cash Flow Overview</h3>
              <p className="legend">
                <span className="dot blue" /> Inflow
                <span className="dot red" /> Outflow
                <span className="dot green" /> Net Cash Flow
              </p>
            </div>
            <Button variant="secondary">This Month</Button>
          </div>
          <CashflowChart />
        </Card>

        <Card className="task-card">
          <div className="section-head">
            <h3>Tasks & Alerts</h3>
          </div>
          <div className="task-list">
            {tasks.map((task) => (
              <div className="task-row" key={task.title}>
                <div>
                  <strong>{task.title}</strong>
                  <p>{task.amount}</p>
                </div>
                <button className="link-button">View</button>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="bottom-grid">
        <Card>
          <p className="muted">Outstanding Invoices</p>
          <h3>₹45,000</h3>
          <p>5 invoices from 5 clients</p>
          <button className="link-button">View all</button>
        </Card>
        <Card>
          <p className="muted">Bills to Pay</p>
          <h3>₹20,000</h3>
          <p>3 bills from 2 vendors</p>
          <button className="link-button">View all</button>
        </Card>
        <Card>
          <div className="section-head">
            <h3>Quick Actions</h3>
          </div>
          <div className="quick-actions">
            <Button onClick={onNewInvoice}><Plus size={16} /> New Invoice</Button>
            <Button variant="secondary" onClick={onAddExpense}><Plus size={16} /> Add Expense</Button>
          </div>
        </Card>
      </section>

      <section className="triple-grid">
        {dashboardInsights.map((insight) => (
          <Card key={insight.title}>
            <p className="muted">{insight.title}</p>
            <h3>{insight.value}</h3>
            <p>{insight.helper}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}

function InvoicesPage({ invoices, customers, selectedInvoice, onSelectInvoice, onNewInvoice, onViewInvoice, onRecordPayment }) {
  const [statusFilter, setStatusFilter] = useState("all");
  const [customerFilter, setCustomerFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortMode, setSortMode] = useState("latest");

  const filteredInvoices = useMemo(() => {
    const term = search.trim().toLowerCase();
    const next = invoices.filter((invoice) => {
      const matchesStatus = statusFilter === "all" ? true : invoice.status.toLowerCase() === statusFilter;
      const matchesCustomer = customerFilter === "all" ? true : invoice.customerName === customerFilter;
      const haystack = `${invoice.id} ${invoice.customerName} ${invoice.customerEmail}`.toLowerCase();
      const matchesSearch = term ? haystack.includes(term) : true;
      return matchesStatus && matchesCustomer && matchesSearch;
    });

    return [...next].sort((a, b) => {
      if (sortMode === "amount") return b.total - a.total;
      return new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime();
    });
  }, [customerFilter, invoices, search, sortMode, statusFilter]);

  const activeInvoice = filteredInvoices.find((invoice) => invoice.id === selectedInvoice.id) ?? filteredInvoices[0] ?? selectedInvoice;

  return (
    <div className="page">
      <PageHeader title="Invoices" actionLabel="New Invoice" onAction={onNewInvoice} />
      <div className="invoice-filter-bar">
        <div className="invoice-filter-grid">
          <Select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="all">All Status</option>
            <option value="paid">Paid</option>
            <option value="due">Due</option>
            <option value="sent">Sent</option>
            <option value="overdue">Overdue</option>
            <option value="draft">Draft</option>
          </Select>
          <Select value={customerFilter} onChange={(event) => setCustomerFilter(event.target.value)}>
            <option value="all">All Customers</option>
            {customers.map((customer) => <option key={customer.email} value={customer.name}>{customer.name}</option>)}
          </Select>
          <Input value="01/04/2024 - 30/04/2024" readOnly />
          <Select value={sortMode} onChange={(event) => setSortMode(event.target.value)}>
            <option value="latest">Latest First</option>
            <option value="amount">Highest Amount</option>
          </Select>
        </div>
        <div className="search-inline invoice-search-box">
          <Search size={16} />
          <Input placeholder="Search invoice..." value={search} onChange={(event) => setSearch(event.target.value)} />
        </div>
      </div>
      <section className="split-layout">
        <Card className="table-card">
          <SimpleTable
            headers={["Invoice #", "Customer", "Issue Date", "Due Date", "Amount", "Status", "Actions"]}
            rows={filteredInvoices.map((invoice) => ({
              key: invoice.id,
              selected: activeInvoice.id === invoice.id,
              onClick: () => onSelectInvoice(invoice),
              cells: [
                invoice.id,
                invoice.customerName,
                humanDate(invoice.issueDate),
                humanDate(invoice.dueDate),
                currency(invoice.total),
                <StatusBadge status={invoice.status} />,
                <div className="table-actions">
                  <Button
                    variant="secondary"
                    className="small-btn"
                    onClick={(event) => {
                      event.stopPropagation();
                      onSelectInvoice(invoice);
                      onViewInvoice();
                    }}
                  >
                    View
                  </Button>
                  <button className="icon-button" onClick={(event) => event.stopPropagation()}>
                    <MoreVertical size={16} />
                  </button>
                </div>,
              ],
            }))}
          />
          <TableFooter text={`Showing 1 to ${filteredInvoices.length} of ${invoices.length} invoices`} />
        </Card>

        <Card className="side-detail">
          <Badge tone={activeInvoice.amountDue > 0 ? "warning" : "success"} className="align-end">
            {activeInvoice.amountDue > 0 ? "Due" : "Paid"}
          </Badge>
          <h3>{activeInvoice.id}</h3>
          <div className="detail-heading">
            <strong>{activeInvoice.customerName}</strong>
            <p>{activeInvoice.customerEmail}</p>
          </div>
          <h2>{currency(activeInvoice.total)}</h2>
          <p>Due on {humanDate(activeInvoice.dueDate)}</p>
          <Button variant="secondary" onClick={() => { onSelectInvoice(activeInvoice); onViewInvoice(); }}>View Invoice PDF</Button>
          <Button onClick={() => { onSelectInvoice(activeInvoice); onRecordPayment(); }}>Record Payment</Button>
          <div className="summary-list">
            <div><span>Subtotal</span><strong>{currency(activeInvoice.subtotal)}</strong></div>
            <div><span>GST</span><strong>{currency(activeInvoice.taxAmount)}</strong></div>
            <div><span>Total</span><strong>{currency(activeInvoice.total)}</strong></div>
            <div><span>Amount Paid</span><strong>{currency(activeInvoice.amountPaid)}</strong></div>
            <div className="danger-row"><span>Amount Due</span><strong>{currency(activeInvoice.amountDue)}</strong></div>
          </div>
        </Card>
      </section>
    </div>
  );
}

function CreateInvoicePage({ draft, onDraftChange, onSave, customers, itemMaster, onAddCustomer, onAddItem, onPreview }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const stepLabels = ["Customer", "Line Items", "Taxes & Terms", "Preview", "Send"];
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [showAddItem, setShowAddItem] = useState(false);
  const invoice = normalizeInvoice(draft);

  function updateField(field, value) {
    onDraftChange((current) => normalizeInvoice({ ...current, [field]: value }));
  }

  function updateCustomer(name) {
    const customer = customers.find((item) => item.name === name) ?? customers[0];
    onDraftChange((current) =>
      normalizeInvoice({
        ...current,
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone,
        customerWebsite: customer.website,
        customerCurrency: customer.currency,
        customerAddress: customer.address,
        primaryContactName: customer.primaryContactName,
        primaryContactRole: customer.primaryContactRole,
        secondaryContactName: customer.secondaryContactName,
        secondaryContactRole: customer.secondaryContactRole,
        secondaryContactPhone: customer.secondaryContactPhone,
        secondaryContactEmail: customer.secondaryContactEmail,
        customerNotes: customer.notes,
      }),
    );
  }

  function updateLineItem(index, field, value) {
    onDraftChange((current) => {
      const next = current.lineItems.map((item, itemIndex) =>
        itemIndex === index
          ? {
              ...item,
              [field]:
                field === "quantity" || field === "price" || field === "gstRate" || field === "discountRate"
                  ? Number(value)
                  : value,
            }
          : item,
      );
      return normalizeInvoice({ ...current, lineItems: next });
    });
  }

  function addLineItem() {
    onDraftChange((current) =>
      normalizeInvoice({
        ...current,
        lineItems: [
          ...current.lineItems,
          {
            itemCode: itemMaster[0]?.code ?? "CUSTOM",
            title: itemMaster[0]?.name ?? "New service",
            description: itemMaster[0]?.description ?? "Describe scope",
            quantity: 1,
            price: itemMaster[0]?.unitPrice ?? 0,
            gstRate: itemMaster[0]?.defaultGstRate ?? 18,
            discountRate: itemMaster[0]?.defaultDiscountRate ?? 0,
          },
        ],
      }),
    );
  }

  function removeLineItem(index) {
    onDraftChange((current) =>
      normalizeInvoice({
        ...current,
        lineItems: current.lineItems.filter((_, itemIndex) => itemIndex !== index),
      }),
    );
  }

  function saveAndReturn(status) {
    const saved = onSave(invoice, status);
    onDraftChange(createBlankInvoiceDraft());
    navigate("/invoices");
    return saved;
  }

  function applyCustomerDraft() {
    onAddCustomer(invoice);
    setShowAddCustomer(false);
  }

  function applyItemDraft(itemIndex) {
    const item = invoice.lineItems[itemIndex];
    onAddItem({
      code: item.itemCode || `ITEM-${Date.now()}`,
      name: item.title,
      description: item.description,
      unitPrice: item.price,
      defaultGstRate: item.gstRate || 0,
      defaultDiscountRate: item.discountRate || 0,
    });
    setShowAddItem(false);
  }

  function selectItemMaster(itemIndex, code) {
    const match = itemMaster.find((item) => item.code === code);
    if (!match) return;
    onDraftChange((current) =>
      normalizeInvoice({
        ...current,
        lineItems: current.lineItems.map((item, index) =>
          index === itemIndex
            ? {
                ...item,
                itemCode: match.code,
                title: match.name,
                description: match.description,
                price: match.unitPrice,
                gstRate: match.defaultGstRate,
                discountRate: match.defaultDiscountRate,
              }
            : item,
        ),
      }),
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>Create Invoice</h2>
        <Button variant="secondary" onClick={() => onPreview(invoice)}>Quick Preview</Button>
      </div>

      <div className="stepper">
        {stepLabels.map((label, index) => (
          <div className="stepper-item" key={label}>
            <div className={`step-badge ${step >= index + 1 ? "active" : ""}`}>{index + 1}</div>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <Card className="invoice-builder full-width">
        {step === 1 && (
          <div className="invoice-builder-grid">
            <div className="invoice-panel">
              <div className="section-head">
                <h3>Bill To</h3>
                <button className="link-button" onClick={() => setShowAddCustomer((current) => !current)}>Add Customer</button>
              </div>
              <div className="form-grid">
                <FormField label="Customer Name">
                  <Select value={invoice.customerName} onChange={(event) => updateCustomer(event.target.value)}>
                    {customers.map((customer) => <option key={customer.email} value={customer.name}>{customer.name}</option>)}
                  </Select>
                </FormField>
                <FormField label="Primary Contact Name">
                  <Input value={invoice.primaryContactName || ""} onChange={(event) => updateField("primaryContactName", event.target.value)} />
                </FormField>
                <FormField label="Primary Contact Role">
                  <Input value={invoice.primaryContactRole || ""} onChange={(event) => updateField("primaryContactRole", event.target.value)} />
                </FormField>
                <FormField label="Email">
                  <Input value={invoice.customerEmail} onChange={(event) => updateField("customerEmail", event.target.value)} />
                </FormField>
                <FormField label="Phone">
                  <Input value={invoice.customerPhone} onChange={(event) => updateField("customerPhone", event.target.value)} />
                </FormField>
                <FormField label="Website">
                  <Input value={invoice.customerWebsite || ""} onChange={(event) => updateField("customerWebsite", event.target.value)} />
                </FormField>
                <FormField label="Currency">
                  <Select value={invoice.customerCurrency || "INR"} onChange={(event) => updateField("customerCurrency", event.target.value)}>
                    <option value="INR">INR</option>
                    <option value="USD">USD</option>
                    <option value="AED">AED</option>
                  </Select>
                </FormField>
                <FormField label="Invoice Number">
                  <Input value={invoice.id} onChange={(event) => updateField("id", event.target.value)} />
                </FormField>
                <label className="field field-full">
                  <span>Billing Address</span>
                  <textarea
                    className="textarea"
                    rows={5}
                    value={invoice.customerAddress.join("\n")}
                    onChange={(event) => updateField("customerAddress", event.target.value.split("\n"))}
                  />
                </label>
                <FormField label="Secondary Contact Name">
                  <Input value={invoice.secondaryContactName || ""} onChange={(event) => updateField("secondaryContactName", event.target.value)} />
                </FormField>
                <FormField label="Secondary Contact Role">
                  <Input value={invoice.secondaryContactRole || ""} onChange={(event) => updateField("secondaryContactRole", event.target.value)} />
                </FormField>
                <FormField label="Secondary Contact Phone">
                  <Input value={invoice.secondaryContactPhone || ""} onChange={(event) => updateField("secondaryContactPhone", event.target.value)} />
                </FormField>
                <FormField label="Secondary Contact Email">
                  <Input value={invoice.secondaryContactEmail || ""} onChange={(event) => updateField("secondaryContactEmail", event.target.value)} />
                </FormField>
                <label className="field field-full">
                  <span>Secondary Contact / Customer Notes</span>
                  <textarea className="textarea" rows={4} value={invoice.customerNotes || ""} onChange={(event) => updateField("customerNotes", event.target.value)} />
                </label>
              </div>
              {showAddCustomer && (
                <div className="inline-actions">
                  <Button variant="secondary" onClick={() => setShowAddCustomer(false)}>Cancel</Button>
                  <Button onClick={applyCustomerDraft}>Save Customer</Button>
                </div>
              )}
            </div>

            <Card className="invoice-side-sheet">
              <h3>Invoice Dates</h3>
              <FormField label="Invoice Date">
                <Input type="date" value={invoice.issueDate} onChange={(event) => updateField("issueDate", event.target.value)} />
              </FormField>
              <FormField label="Payment Due">
                <Input type="date" value={invoice.dueDate} onChange={(event) => updateField("dueDate", event.target.value)} />
              </FormField>
              <div className="invoice-side-stat">
                <span>Amount Due</span>
                <strong>{currency(invoice.amountDue)}</strong>
              </div>
            </Card>
          </div>
        )}

        {step === 2 && (
          <div className="invoice-panel">
            <div className="section-head">
              <h3>Line Items</h3>
              <div className="button-group-inline">
                <Button variant="secondary" onClick={() => setShowAddItem((current) => !current)}>Add to Item Master</Button>
                <Button variant="secondary" onClick={addLineItem}><Plus size={16} /> Add Row</Button>
              </div>
            </div>
            <div className="line-item-editor">
              {invoice.lineItems.map((item, index) => (
                <Card key={`${item.title}-${index}`} className="line-editor-card">
                  <div className="line-editor-head">
                    <strong>Item {index + 1}</strong>
                    {invoice.lineItems.length > 1 && (
                      <button className="icon-button" onClick={() => removeLineItem(index)}>
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  <div className="form-grid">
                    <FormField label="Item">
                      <Select value={item.itemCode || ""} onChange={(event) => selectItemMaster(index, event.target.value)}>
                        {itemMaster.map((masterItem) => <option key={masterItem.code} value={masterItem.code}>{masterItem.name}</option>)}
                      </Select>
                    </FormField>
                    <FormField label="Custom Title">
                      <Input value={item.title} onChange={(event) => updateLineItem(index, "title", event.target.value)} />
                    </FormField>
                    <FormField label="Quantity">
                      <Input type="number" value={item.quantity} onChange={(event) => updateLineItem(index, "quantity", event.target.value)} />
                    </FormField>
                    <FormField label="Unit Price">
                      <Input type="number" value={item.price} onChange={(event) => updateLineItem(index, "price", event.target.value)} />
                    </FormField>
                    <FormField label="GST %">
                      <Input type="number" value={item.gstRate || 0} onChange={(event) => updateLineItem(index, "gstRate", event.target.value)} />
                    </FormField>
                    <FormField label="Discount %">
                      <Input type="number" value={item.discountRate || 0} onChange={(event) => updateLineItem(index, "discountRate", event.target.value)} />
                    </FormField>
                    <div className="field">
                      <span>Amount</span>
                      <div className="computed-box">{currency(item.quantity * item.price)}</div>
                    </div>
                    <label className="field field-full">
                      <span>Description</span>
                      <textarea className="textarea" rows={3} value={item.description} onChange={(event) => updateLineItem(index, "description", event.target.value)} />
                    </label>
                    {showAddItem && index === invoice.lineItems.length - 1 && (
                      <div className="field field-full">
                        <div className="inline-actions">
                          <Button variant="secondary" onClick={() => setShowAddItem(false)}>Cancel</Button>
                          <Button onClick={() => applyItemDraft(index)}>Save to Item Master</Button>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="invoice-builder-grid">
            <div className="invoice-panel">
              <div className="section-head"><h3>Taxes, Discounts & Notes</h3></div>
              <div className="form-grid">
                <div className="field field-full">
                  <span>Item-level taxes and discounts</span>
                  <div className="computed-box">GST and discount are now configured on each line item in Step 2.</div>
                </div>
                <label className="field field-full">
                  <span>Notes / Terms</span>
                  <textarea className="textarea" rows={5} value={invoice.notes} onChange={(event) => updateField("notes", event.target.value)} />
                </label>
                <label className="field field-full">
                  <span>Bank Details</span>
                  <textarea className="textarea" rows={5} value={invoice.bankDetails.join("\n")} onChange={(event) => updateField("bankDetails", event.target.value.split("\n"))} />
                </label>
              </div>
            </div>
            <Card className="invoice-side-sheet">
              <h3>Totals</h3>
              <InfoRow label="Subtotal" value={currency(invoice.subtotal)} />
              <InfoRow label="Discount" value={currency(invoice.discountAmount)} />
              <InfoRow label="GST Total" value={currency(invoice.taxAmount)} />
              <InfoRow label="Total" value={currency(invoice.total)} />
              <div className="invoice-side-stat danger">
                <span>Amount Due</span>
                <strong>{currency(invoice.amountDue)}</strong>
              </div>
            </Card>
          </div>
        )}

        {step === 4 && (
          <div className="invoice-preview-shell">
            <InvoiceDocument invoice={invoice} />
            <div className="preview-toolbar">
              <Button variant="secondary" onClick={() => onPreview(invoice)}>Refresh Preview</Button>
              <Button onClick={() => downloadInvoiceDocument(invoice)}>Download PDF</Button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="invoice-builder-grid">
            <Card className="send-card">
              <p className="eyebrow">Ready to send</p>
              <h3>{invoice.id}</h3>
              <p>This invoice is prepared in a formal PDF-style layout with line items, GST, terms, and bank details.</p>
              <div className="send-actions">
                <Button onClick={() => saveAndReturn("Sent")}>Save & Mark Sent</Button>
                <Button variant="secondary" onClick={() => saveAndReturn("Draft")}>Save as Draft</Button>
              </div>
            </Card>
            <div className="invoice-preview-shell compact">
              <InvoiceDocument invoice={invoice} compact />
            </div>
          </div>
        )}

        <div className="form-actions">
          <Button variant="secondary" onClick={() => (step === 1 ? navigate("/invoices") : setStep((current) => current - 1))}>
            <ChevronLeft size={16} /> {step === 1 ? "Cancel" : "Back"}
          </Button>
          <div className="button-group-inline">
            {step < 4 && <Button variant="secondary" onClick={() => onPreview(invoice)}>Preview</Button>}
            {step < 5 && (
              <Button onClick={() => setStep((current) => Math.min(current + 1, 5))}>
                Next <ChevronRight size={16} />
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

function EstimatesPage({ onNewInvoice }) {
  return (
    <ModulePage
      title="Estimates"
      actionLabel="New Estimate"
      onAction={onNewInvoice}
      summary={<><KpiCard label="Open estimates" value="₹67,400" helper="4 active quotes" /><KpiCard label="Conversion rate" value="62%" helper="Last 30 days" /><KpiCard label="Awaiting approval" value="2 clients" helper="Expected this week" /></>}
      main={
        <Card className="table-card">
          <SimpleTable
            headers={["Estimate #", "Customer", "Created", "Amount", "Status"]}
            rows={estimates.map((estimate) => ({
              key: estimate.id,
              cells: [estimate.id, estimate.customer, estimate.createdAt, estimate.amount, <StatusBadge status={estimate.status} />],
            }))}
          />
        </Card>
      }
      side={
        <Card className="side-detail">
          <h3>Quote pipeline</h3>
          <InfoRow label="Drafts" value="1" />
          <InfoRow label="Sent" value="1" />
          <InfoRow label="Approved" value="1" />
          <InfoRow label="Expired" value="1" />
          <Button>Convert approved to invoice</Button>
        </Card>
      }
    />
  );
}

function CustomersPage() {
  return (
    <ModulePage
      title="Customers"
      actionLabel="Add Customer"
      onAction={() => {}}
      summary={<><KpiCard label="Active customers" value="24" helper="4 new this month" /><KpiCard label="Avg. payment cycle" value="11 days" helper="Improved by 2 days" /><KpiCard label="Top segment" value="Enterprise" helper="42% of revenue" /></>}
      main={
        <Card className="table-card">
          <SimpleTable
            headers={["Customer", "Email", "Phone", "Open Invoices", "Lifetime Value", "Segment"]}
            rows={customers.map((customer) => ({
              key: customer.email,
              cells: [customer.name, customer.email, customer.phone, customer.openInvoices, customer.lifetimeValue, customer.segment],
            }))}
          />
        </Card>
      }
      side={
        <Card className="side-detail">
          <h3>Relationship Health</h3>
          <p>ABC Pvt. Ltd. is your healthiest account with consistent on-time payments and the highest repeat billing.</p>
          <Button variant="secondary">View account history</Button>
        </Card>
      }
    />
  );
}

function BillsPage({ onAddExpense }) {
  return (
    <ModulePage
      title="Bills"
      actionLabel="Add Bill"
      onAction={onAddExpense}
      summary={<><KpiCard label="Due this week" value="₹22,900" helper="2 scheduled payouts" /><KpiCard label="Overdue" value="₹12,000" helper="Office rent requires attention" /><KpiCard label="Auto-pay enabled" value="4 vendors" helper="Software subscriptions" /></>}
      main={
        <Card className="table-card">
          <SimpleTable
            headers={["Bill #", "Vendor", "Due Date", "Amount", "Status"]}
            rows={bills.map((bill) => ({
              key: bill.id,
              cells: [bill.id, bill.vendor, bill.dueDate, bill.amount, <StatusBadge status={bill.status} />],
            }))}
          />
        </Card>
      }
      side={
        <Card className="side-detail">
          <h3>Upcoming payout plan</h3>
          <InfoRow label="24 Apr" value="Figma · ₹4,300" />
          <InfoRow label="25 Apr" value="AWS India · ₹18,600" />
          <InfoRow label="30 Apr" value="Office Rent · ₹12,000" />
          <Button>Schedule batch payment</Button>
        </Card>
      }
    />
  );
}

function VendorsPage() {
  return (
    <ModulePage
      title="Vendors"
      actionLabel="Add Vendor"
      onAction={() => {}}
      summary={<><KpiCard label="Monthly spend" value="₹54,700" helper="Across 14 vendors" /><KpiCard label="Largest category" value="Infrastructure" helper="34% of purchases" /><KpiCard label="Renegotiation opportunities" value="3" helper="Based on spend trend" /></>}
      main={
        <Card className="table-card">
          <SimpleTable
            headers={["Vendor", "Category", "Spend", "Terms"]}
            rows={vendors.map((vendor) => ({
              key: vendor.name,
              cells: [vendor.name, vendor.category, vendor.spend, vendor.paymentTerms],
            }))}
          />
        </Card>
      }
      side={
        <Card className="side-detail">
          <h3>Vendor Notes</h3>
          <p>AWS India and Office Rent together make up the majority of fixed monthly obligations. Consider setting spending alerts for both.</p>
          <Button variant="secondary">Export vendor summary</Button>
        </Card>
      }
    />
  );
}

function TransactionsPage({ onAddTransaction }) {
  const [activeTab, setActiveTab] = useState("details");
  return (
    <div className="page">
      <PageHeader title="Transactions" actionLabel="Add Transaction" onAction={onAddTransaction} />
      <FilterBar searchPlaceholder="Search transactions..." />
      <section className="split-layout">
        <Card className="table-card">
          <SimpleTable
            headers={["Date", "Description", "Category", "Account", "Amount", "Status", ""]}
            rows={transactions.map((tx) => ({
              key: `${tx.date}-${tx.description}`,
              cells: [tx.date, tx.description, tx.category, tx.account, tx.amount, <StatusBadge status={tx.status} />, <button className="icon-button"><MoreVertical size={16} /></button>],
            }))}
          />
          <TableFooter text="Showing 1 to 7 of 120 transactions" />
        </Card>

        <Card className="side-detail">
          <div className="tab-strip">
            <button className={activeTab === "details" ? "active" : ""} onClick={() => setActiveTab("details")}>Details</button>
            <button className={activeTab === "receipt" ? "active" : ""} onClick={() => setActiveTab("receipt")}>Receipt</button>
          </div>
          {activeTab === "receipt" ? (
            <div className="receipt-card">
              <div className="receipt-paper">
                <p>amazon.in</p>
                <p>Sold by Cloudtail India Pvt. Limited</p>
                <hr />
                <p>Office chair mat</p>
                <p>Amount: ₹2,000</p>
                <p>Date: 22/04/2024</p>
              </div>
              <button className="link-button">Edit Details</button>
            </div>
          ) : (
            <div className="detail-form">
              <FormField label="Description"><Input defaultValue="Amazon India" /></FormField>
              <FormField label="Category"><Select defaultValue="office"><option value="office">Office Expenses</option></Select></FormField>
              <FormField label="Account"><Select defaultValue="bank"><option value="bank">Business Bank</option></Select></FormField>
              <div className="detail-summary">
                <div><span>Amount</span><strong>-₹1,000</strong></div>
                <div><span>Date</span><strong>22/04/2024</strong></div>
              </div>
              <Button variant="danger">Delete</Button>
            </div>
          )}
        </Card>
      </section>
    </div>
  );
}

function AccountsPage() {
  return (
    <ModulePage
      title="Chart of Accounts"
      actionLabel="New Account"
      onAction={() => {}}
      summary={<><KpiCard label="Assets" value="₹1,77,000" helper="Cash and receivables" /><KpiCard label="Liabilities" value="₹20,000" helper="Open payables" /><KpiCard label="Monthly close" value="82%" helper="Ready for reconciliation" /></>}
      main={
        <Card className="table-card">
          <SimpleTable
            headers={["Code", "Account", "Type", "Balance"]}
            rows={accounts.map((account) => ({
              key: account.code,
              cells: [account.code, account.name, account.type, account.balance],
            }))}
          />
        </Card>
      }
      side={
        <Card className="side-detail">
          <h3>Account Health</h3>
          <p>Receivables remain elevated this month. Pair the aging report with reminders to shorten the cash conversion cycle.</p>
          <Button variant="secondary">Open general ledger</Button>
        </Card>
      }
    />
  );
}

function ReconciliationPage() {
  return (
    <ModulePage
      title="Reconciliation"
      actionLabel="Start Review"
      onAction={() => {}}
      summary={<><KpiCard label="Accounts reconciled" value="1 / 3" helper="For Apr 2024" /><KpiCard label="Unmatched items" value="9" helper="Need manual review" /><KpiCard label="Difference to clear" value="₹1,690" helper="Across all accounts" /></>}
      main={
        <Card className="table-card">
          <SimpleTable
            headers={["Account", "Period", "Matched", "Difference", "Status"]}
            rows={reconciliations.map((item) => ({
              key: item.account,
              cells: [item.account, item.period, item.matched, item.difference, <StatusBadge status={item.status} />],
            }))}
          />
        </Card>
      }
      side={
        <Card className="side-detail">
          <h3>Next best action</h3>
          <p>Finish Business Bank first. It has the highest financial impact and only a small variance left to resolve.</p>
          <Button>Match transactions</Button>
        </Card>
      }
    />
  );
}

function ReportsPage() {
  return (
    <div className="page">
      <PageHeader title="Reports" actionLabel="Export Pack" onAction={() => {}} />
      <section className="stats-grid">
        {reportCards.map((report) => (
          <Card key={report.title} className="stat-card">
            <p className="muted">{report.title}</p>
            <h3>{report.value}</h3>
            <p>{report.period}</p>
          </Card>
        ))}
      </section>
      <section className="content-grid">
        <Card>
          <div className="section-head">
            <h3>Recommended reports</h3>
          </div>
          <div className="stack-list">
            <InsightRow icon={FileText} title="Monthly P&L Pack" meta="Prepared for founder review" />
            <InsightRow icon={ChartNoAxesCombined} title="Cash Flow Projection" meta="Forecast next 8 weeks" />
            <InsightRow icon={ReceiptIndianRupee} title="GST Summary" meta="Tax-ready export available" />
          </div>
        </Card>
        <Card>
          <div className="section-head">
            <h3>Report automation</h3>
          </div>
          <div className="stack-list">
            <InfoRow label="Every Monday" value="Executive snapshot emailed" />
            <InfoRow label="Month-end" value="Close checklist + report bundle" />
            <InfoRow label="Quarterly" value="Growth trend presentation" />
          </div>
        </Card>
      </section>
    </div>
  );
}

function PayrollPage() {
  return (
    <div className="page">
      <PageHeader title="Payroll" actionLabel="Run Payroll" onAction={() => {}} />
      <section className="triple-grid">
        <KpiCard label="Current headcount" value="12" helper="9 full-time · 3 contractors" />
        <KpiCard label="Upcoming payroll" value="₹2,84,000" helper="Scheduled for 30 Apr" />
        <KpiCard label="Compliance checks" value="All green" helper="TDS and PT configured" />
      </section>
      <section className="content-grid">
        <Card className="table-card">
          <SimpleTable
            headers={["Period", "Employees", "Gross Pay", "Tax", "Status"]}
            rows={payrollRuns.map((run) => ({
              key: run.period,
              cells: [run.period, run.employees, run.gross, run.tax, <StatusBadge status={run.status} />],
            }))}
          />
        </Card>
        <Card className="table-card">
          <SimpleTable
            headers={["Employee", "Role", "Salary", "Status"]}
            rows={employees.map((employee) => ({
              key: employee.name,
              cells: [employee.name, employee.role, employee.salary, <StatusBadge status={employee.status} />],
            }))}
          />
        </Card>
      </section>
    </div>
  );
}

function ContactsPage() {
  return (
    <ModulePage
      title="Contacts"
      actionLabel="Add Contact"
      onAction={() => {}}
      summary={<><KpiCard label="Client contacts" value="48" helper="Across sales and finance" /><KpiCard label="Warm relationships" value="14" helper="Follow-up this week" /><KpiCard label="Response rate" value="91%" helper="Average across reminders" /></>}
      main={
        <Card className="table-card">
          <SimpleTable
            headers={["Name", "Company", "Role", "Email"]}
            rows={contacts.map((contact) => ({
              key: contact.email,
              cells: [contact.name, contact.company, contact.role, contact.email],
            }))}
          />
        </Card>
      }
      side={
        <Card className="side-detail">
          <h3>Follow-up queue</h3>
          <InfoRow label="Today" value="Invoice reminder to XYZ Solutions" />
          <InfoRow label="Tomorrow" value="Check estimate feedback from Bright Labs" />
          <Button variant="secondary">Open communication log</Button>
        </Card>
      }
    />
  );
}

function SettingsPage() {
  return (
    <div className="page">
      <PageHeader title="Settings" actionLabel="Save Changes" onAction={() => {}} />
      <section className="content-grid">
        <Card>
          <div className="section-head">
            <h3>Workspace Configuration</h3>
          </div>
          <div className="stack-list">
            {settingsGroups.map((group) => (
              <div className="task-row" key={group.title}>
                <div>
                  <strong>{group.title}</strong>
                  <p>{group.detail}</p>
                </div>
                <Button variant="secondary">Edit</Button>
              </div>
            ))}
          </div>
        </Card>
        <Card className="side-detail">
          <h3>Workspace Status</h3>
          <InfoRow label="Data region" value="India" />
          <InfoRow label="Backup cadence" value="Every 6 hours" />
          <InfoRow label="Connected apps" value="3 live integrations" />
          <Button>Review security settings</Button>
        </Card>
      </section>
    </div>
  );
}

function ModulePage({ title, actionLabel, onAction, summary, main, side }) {
  return (
    <div className="page">
      <PageHeader title={title} actionLabel={actionLabel} onAction={onAction} />
      <section className="triple-grid">{summary}</section>
      <section className="split-layout">{main}{side}</section>
    </div>
  );
}

function PageHeader({ title, actionLabel, onAction }) {
  return (
    <div className="page-header">
      <h2>{title}</h2>
      <Button onClick={onAction}><Plus size={16} /> {actionLabel}</Button>
    </div>
  );
}

function FilterBar({ searchPlaceholder }) {
  return (
    <div className="filters-row">
      <Select defaultValue="one"><option value="one">All Status</option></Select>
      <Select defaultValue="two"><option value="two">All Customers</option></Select>
      <Input value="01/04/2024 - 30/04/2024" readOnly />
      <Select defaultValue="three"><option value="three">More Filters</option></Select>
      <div className="search-inline">
        <Search size={16} />
        <Input placeholder={searchPlaceholder} />
      </div>
    </div>
  );
}

function SimpleTable({ headers, rows }) {
  return (
    <table className="data-table">
      <thead>
        <tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.key} className={row.selected ? "selected" : ""} onClick={row.onClick}>
            {row.cells.map((cell, index) => <td key={`${row.key}-${index}`}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function TableFooter({ text }) {
  return (
    <div className="table-footer">
      <p>{text}</p>
      <div className="pagination">
        <button className="pagination-btn active">1</button>
        <button className="pagination-btn">2</button>
        <button className="pagination-btn">3</button>
        <button className="pagination-btn">4</button>
        <button className="pagination-btn">5</button>
      </div>
    </div>
  );
}

function CashflowChart() {
  const maxAbs = useMemo(() => Math.max(...cashflow.map((item) => Math.max(item.inflow, Math.abs(item.outflow)))), []);
  const barWidth = 100 / cashflow.length;
  const netPoints = cashflow.map((item, index) => `${index * barWidth + barWidth / 2},${50 - (item.net / maxAbs) * 28}`).join(" ");

  return (
    <div className="chart-wrap">
      <svg viewBox="0 0 100 100" className="chart-svg" preserveAspectRatio="none">
        {[20, 40, 60, 80].map((value) => <line key={value} x1="0" y1={value} x2="100" y2={value} className="grid-line" />)}
        {cashflow.map((item, index) => {
          const x = index * barWidth + 1.5;
          const inflowHeight = (item.inflow / maxAbs) * 25;
          const outflowHeight = (Math.abs(item.outflow) / maxAbs) * 25;
          return (
            <g key={item.day}>
              <rect x={x} y={50 - inflowHeight} width={barWidth / 3} height={inflowHeight} rx="1" className="bar-blue" />
              <rect x={x + barWidth / 3 + 1} y="50" width={barWidth / 3} height={outflowHeight} rx="1" className="bar-red" />
            </g>
          );
        })}
        <polyline points={netPoints} fill="none" className="line-green" />
      </svg>
      <div className="chart-labels">{cashflow.map((item) => <span key={item.day}>{item.day}</span>)}</div>
    </div>
  );
}

function StatusBadge({ status }) {
  const tone = status === "Paid" || status === "Matched" || status === "Approved" || status === "Processed" || status === "Complete" || status === "Active"
    ? "success"
    : status === "Due" || status === "Scheduled" || status === "Needs review"
      ? "warning"
      : status === "Overdue" || status === "Expired"
        ? "danger"
        : "info";
  return <Badge tone={tone}>{status}</Badge>;
}

function KpiCard({ label, value, helper }) {
  return (
    <Card className="stat-card">
      <p className="muted">{label}</p>
      <h3>{value}</h3>
      <p>{helper}</p>
    </Card>
  );
}

function InsightRow({ icon: Icon, title, meta }) {
  return (
    <div className="mini-row">
      <div className="mini-icon"><Icon size={16} /></div>
      <div>
        <strong>{title}</strong>
        <p>{meta}</p>
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return <div className="info-row"><span>{label}</span><strong>{value}</strong></div>;
}

function FormField({ label, children }) {
  return <label className="field"><span>{label}</span>{children}</label>;
}

function NewInvoiceModal({ open, onClose, onOpenBuilder, customers }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    customerName: customers[0].name,
    issueDate: "2024-10-07",
    dueDate: "2024-10-07",
  });

  return (
    <Modal open={open} onClose={onClose} title="Create a new invoice">
      <div className="modal-body">
        <div className="form-grid">
          <FormField label="Customer">
            <Select value={form.customerName} onChange={(event) => setForm((current) => ({ ...current, customerName: event.target.value }))}>
              {customers.map((customer) => <option key={customer.email} value={customer.name}>{customer.name}</option>)}
            </Select>
          </FormField>
          <FormField label="Issue Date">
            <Input type="date" value={form.issueDate} onChange={(event) => setForm((current) => ({ ...current, issueDate: event.target.value }))} />
          </FormField>
          <FormField label="Due Date">
            <Input type="date" value={form.dueDate} onChange={(event) => setForm((current) => ({ ...current, dueDate: event.target.value }))} />
          </FormField>
        </div>
        <div className="modal-actions">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button
            onClick={() => {
              const customer = customers.find((item) => item.name === form.customerName) ?? customers[0];
              onOpenBuilder({
                customerName: customer.name,
                customerEmail: customer.email,
                customerPhone: customer.phone,
                customerAddress: [customer.name, "Accounts Payable", "Bengaluru, Karnataka 560041", "India"],
                issueDate: form.issueDate,
                dueDate: form.dueDate,
              });
              navigate("/create-invoice");
            }}
          >
            Open full builder
          </Button>
        </div>
      </div>
    </Modal>
  );
}

function ExpenseModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Add an expense">
      <div className="modal-body">
        <div className="form-grid">
          <FormField label="Vendor"><Input defaultValue="Amazon India" /></FormField>
          <FormField label="Category"><Select defaultValue="office"><option value="office">Office Expenses</option></Select></FormField>
          <label className="field field-full">
            <span>Notes</span>
            <textarea className="textarea" rows={4} defaultValue="Desk accessories and supplies" />
          </label>
        </div>
        <div className="modal-actions">
          <Button variant="secondary" onClick={onClose}>Close</Button>
          <Button onClick={onClose}>Save Expense</Button>
        </div>
      </div>
    </Modal>
  );
}

function PaymentModal({ open, onClose, invoice }) {
  return (
    <Modal open={open} onClose={onClose} title="Record payment">
      <div className="modal-body">
        <Card className="highlight-card">
          <p className="muted">{invoice.id}</p>
          <h3>{invoice.customerName}</h3>
          <strong>{currency(invoice.amountDue || 0)}</strong>
        </Card>
        <div className="form-grid">
          <FormField label="Payment Method"><Select defaultValue="bank"><option value="bank">Bank Transfer</option><option value="card">Credit Card</option><option value="cash">Cash</option></Select></FormField>
          <FormField label="Reference"><Input defaultValue="TXN-220424-XYZ" /></FormField>
        </div>
        <div className="modal-actions">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={onClose}>Confirm Payment</Button>
        </div>
      </div>
    </Modal>
  );
}

function InvoicePreviewModal({ open, onClose, invoice }) {
  return (
    <Modal open={open} onClose={onClose} title={`Invoice Preview • ${invoice.id}`} width="960px">
      <div className="modal-body">
        <div className="invoice-preview-shell">
          <InvoiceDocument invoice={invoice} />
        </div>
        <div className="modal-actions">
          <Button variant="secondary" onClick={onClose}>Close</Button>
          <Button variant="secondary" onClick={() => downloadInvoiceDocument(invoice)}>Download PDF</Button>
          <Button onClick={onClose}>Share Invoice</Button>
        </div>
      </div>
    </Modal>
  );
}

function InvoiceDocument({ invoice, compact = false }) {
  const doc = normalizeInvoice(invoice);
  return (
    <div className={`invoice-pdf ${compact ? "compact" : ""}`}>
      <div className="invoice-doc-header">
        <div>
          <div className="invoice-doc-title">{doc.previewLabel}</div>
          <h2>{doc.businessProfile.name}</h2>
          <p>{doc.businessProfile.legal}</p>
          {doc.businessProfile.address.map((line) => <p key={line}>{line}</p>)}
          <p>Mobile: {doc.businessProfile.phone}</p>
          <p>{doc.businessProfile.website}</p>
        </div>
        <div className="invoice-doc-meta">
          <div className="meta-card">
            <span>Invoice Number</span>
            <strong>{doc.id}</strong>
          </div>
          <div className="meta-card">
            <span>Invoice Date</span>
            <strong>{humanDate(doc.issueDate)}</strong>
          </div>
          <div className="meta-card">
            <span>Payment Due</span>
            <strong>{humanDate(doc.dueDate)}</strong>
          </div>
          <div className="meta-card highlighted">
            <span>Amount Due (INR)</span>
            <strong>{currency(doc.amountDue)}</strong>
          </div>
        </div>
      </div>

      <div className="invoice-bill-grid">
        <div>
          <p className="invoice-section-label">Bill To</p>
          <strong>{doc.customerName}</strong>
          <p>{doc.primaryContactName || ""}{doc.primaryContactRole ? ` · ${doc.primaryContactRole}` : ""}</p>
          <p>{doc.customerEmail}</p>
          <p>{doc.customerPhone}</p>
          {doc.customerWebsite ? <p>{doc.customerWebsite}</p> : null}
          {doc.customerAddress.map((line) => <p key={line}>{line}</p>)}
        </div>
      </div>

      <table className="invoice-doc-table">
        <thead>
          <tr>
            <th>Items</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>GST</th>
            <th>Discount</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {doc.lineItems.map((item, index) => (
            <tr key={`${item.title}-${index}`}>
              <td>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </td>
              <td>{item.quantity}</td>
              <td>{currency(item.price)}</td>
              <td>{item.gstRate || 0}%</td>
              <td>{item.discountRate || 0}%</td>
              <td>{currency(item.quantity * item.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="invoice-totals-panel">
        <div><span>Subtotal:</span><strong>{currency(doc.subtotal)}</strong></div>
        <div><span>Discount:</span><strong>{currency(doc.discountAmount)}</strong></div>
        <div><span>GST Total:</span><strong>{currency(doc.taxAmount)}</strong></div>
        <div className="total-row"><span>Total:</span><strong>{currency(doc.total)}</strong></div>
        <div className="amount-due-row"><span>Amount Due (INR):</span><strong>{currency(doc.amountDue)}</strong></div>
      </div>

      <div className="invoice-doc-footer">
        <div>
          <p className="invoice-section-label">Notes / Terms</p>
          <p>{doc.notes}</p>
          {doc.customerNotes ? <p>{doc.customerNotes}</p> : null}
        </div>
        <div>
          <p className="invoice-section-label">Bank Details</p>
          {doc.bankDetails.map((line) => <p key={line}>{line}</p>)}
        </div>
      </div>
    </div>
  );
}

function TransactionModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Add transaction">
      <div className="modal-body">
        <div className="form-grid">
          <FormField label="Description"><Input defaultValue="Client retainer payment" /></FormField>
          <FormField label="Amount"><Input defaultValue="+₹15,000" /></FormField>
          <FormField label="Account"><Select defaultValue="business"><option value="business">Business Bank</option></Select></FormField>
          <FormField label="Category"><Select defaultValue="sales"><option value="sales">Sales Income</option></Select></FormField>
        </div>
        <div className="modal-actions">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={onClose}>Add Transaction</Button>
        </div>
      </div>
    </Modal>
  );
}

export default App;
