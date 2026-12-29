
import { useMemo } from "react";
import {
  FileText,
  Download,
  Printer,
  Ticket,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
import { useApp } from "../context/AppContext";

function Reports() {
  const { tickets, customers, agents } = useApp();

  const totalTickets = tickets.length;

  const resolvedTickets = tickets.filter(
    (ticket) =>
      ticket.status === "Resolved" || ticket.status === "Closed"
  ).length;

  const openTickets = tickets.filter(
    (ticket) =>
      ticket.status === "New" ||
      ticket.status === "In Progress" ||
      ticket.status === "Waiting"
  ).length;

  const criticalTickets = tickets.filter(
    (ticket) => ticket.priority === "Critical"
  ).length;

  const statusLabels = [
    "New",
    "In Progress",
    "Waiting",
    "Resolved",
    "Closed",
  ];

  const priorityLabels = [
    "Critical",
    "High",
    "Medium",
    "Low",
    "Informational",
  ];

  const categoryLabels = [
    "Hardware Issue",
    "Software Issue",
    "Network Problem",
    "Mobile Support",
    "Security Issue",
    "Email Support",
  ];

  const getCounts = (labels, property) =>
    labels.map((label) => ({
      label,
      count: tickets.filter(
        (ticket) => ticket[property] === label
      ).length,
    }));

  const statusReport = useMemo(
    () => getCounts(statusLabels, "status"),
    [tickets]
  );

  const priorityReport = useMemo(
    () => getCounts(priorityLabels, "priority"),
    [tickets]
  );

  const categoryReport = useMemo(
    () => getCounts(categoryLabels, "category"),
    [tickets]
  );

  const reportDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const exportCSV = () => {
    const rows = [
      ["SupportPro - Ticket Report"],
      ["Generated On", reportDate],
      [],
      ["Ticket Summary"],
      ["Total Tickets", totalTickets],
      ["Resolved Tickets", resolvedTickets],
      ["Open Tickets", openTickets],
      ["Critical Tickets", criticalTickets],
      [],
      ["Status", "Count"],
      ...statusReport.map((item) => [item.label, item.count]),
      [],
      ["Priority", "Count"],
      ...priorityReport.map((item) => [item.label, item.count]),
      [],
      ["Category", "Count"],
      ...categoryReport.map((item) => [item.label, item.count]),
      [],
      ["Ticket ID", "Title", "Customer", "Priority", "Status", "Agent"],
      ...tickets.map((ticket) => [
        ticket.id,
        ticket.title || ticket.subject || "",
        ticket.customer || ticket.customerName || "",
        ticket.priority || "",
        ticket.status || "",
        ticket.assignedTo || "Unassigned",
      ]),
    ];

    const csvContent = rows
      .map((row) =>
        row
          .map((cell) => {
            const value = String(cell ?? "");
            return `"${value.replace(/"/g, '""')}"`;
          })
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "SupportPro-Ticket-Report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const SummaryCard = ({ title, value, icon: Icon, color }) => (
    <div className="col-12 col-sm-6 col-xl-3">
      <div className="card border-0 shadow-sm report-card">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <p className="text-muted small mb-2">{title}</p>
              <h3 className="fw-bold mb-0">{value}</h3>
            </div>

            <div className={`report-icon ${color}`}>
              <Icon size={23} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ReportTable = ({ title, data }) => (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-body p-4">
        <h5 className="fw-bold mb-3">{title}</h5>

        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Category</th>
                <th className="text-end">Tickets</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr key={item.label}>
                  <td>{item.label}</td>
                  <td className="text-end fw-semibold">
                    {item.count}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page-content">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4 report-header">
        <div>
          <h3 className="fw-bold mb-1">Reports</h3>
          <p className="text-muted mb-0">
            Generate and export your support performance reports.
          </p>
        </div>

        <div className="d-flex flex-wrap gap-2 report-actions">
          <button
            className="btn btn-outline-danger"
            onClick={handlePrint}
          >
            <Printer size={17} className="me-2" />
            Print / PDF
          </button>

          <button
            className="btn btn-danger"
            onClick={exportCSV}
          >
            <Download size={17} className="me-2" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="report-print-area">
        <div className="d-none d-print-block mb-4">
          <h2 className="fw-bold">SupportPro - Support Report</h2>
          <p>Generated on: {reportDate}</p>
        </div>

        {/* Summary */}
        <div className="row g-3 mb-4">
          <SummaryCard
            title="Total Tickets"
            value={totalTickets}
            icon={Ticket}
            color="report-red"
          />

          <SummaryCard
            title="Resolved Tickets"
            value={resolvedTickets}
            icon={CheckCircle}
            color="report-green"
          />

          <SummaryCard
            title="Open Tickets"
            value={openTickets}
            icon={Clock}
            color="report-orange"
          />

          <SummaryCard
            title="Critical Tickets"
            value={criticalTickets}
            icon={AlertCircle}
            color="report-purple"
          />
        </div>

        {/* Additional statistics */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="fw-bold mb-3">Support Overview</h5>

            <div className="row g-3">
              <div className="col-6 col-md-3">
                <p className="text-muted small mb-1">Total Customers</p>
                <h4 className="fw-bold">{customers.length}</h4>
              </div>

              <div className="col-6 col-md-3">
                <p className="text-muted small mb-1">Total Agents</p>
                <h4 className="fw-bold">{agents.length}</h4>
              </div>

              <div className="col-6 col-md-3">
                <p className="text-muted small mb-1">Resolution Rate</p>
                <h4 className="fw-bold">
                  {totalTickets
                    ? Math.round((resolvedTickets / totalTickets) * 100)
                    : 0}%
                </h4>
              </div>

              <div className="col-6 col-md-3">
                <p className="text-muted small mb-1">Report Date</p>
                <h6 className="fw-bold">{reportDate}</h6>
              </div>
            </div>
          </div>
        </div>

        {/* Breakdown Tables */}
        <div className="row g-4 mb-4">
          <div className="col-12 col-lg-4">
            <ReportTable
              title="Tickets by Status"
              data={statusReport}
            />
          </div>

          <div className="col-12 col-lg-4">
            <ReportTable
              title="Tickets by Priority"
              data={priorityReport}
            />
          </div>

          <div className="col-12 col-lg-4">
            <ReportTable
              title="Tickets by Category"
              data={categoryReport}
            />
          </div>
        </div>

        {/* Detailed Tickets */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <FileText className="text-danger" size={22} />
              <h5 className="fw-bold mb-0">Detailed Ticket Report</h5>
            </div>

            {tickets.length === 0 ? (
              <p className="text-muted mb-0">No tickets available.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr>
                      <th>Ticket ID</th>
                      <th>Title</th>
                      <th>Customer</th>
                      <th>Priority</th>
                      <th>Status</th>
                      <th>Assigned Agent</th>
                    </tr>
                  </thead>

                  <tbody>
                    {tickets.map((ticket) => (
                      <tr key={ticket.id}>
                        <td>#{ticket.id}</td>
                        <td>{ticket.title || ticket.subject || "Untitled"}</td>
                        <td>
                          {ticket.customer || ticket.customerName || "—"}
                        </td>
                        <td>{ticket.priority || "—"}</td>
                        <td>{ticket.status || "—"}</td>
                        <td>{ticket.assignedTo || "Unassigned"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
