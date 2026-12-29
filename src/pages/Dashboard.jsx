
import {
  Ticket,
  Clock,
  CheckCircle,
  Users,
  TrendingUp,
} from "lucide-react";
import { useApp } from "../context/AppContext";

function Dashboard() {
  const { tickets } = useApp();

  const totalTickets = tickets.length;

  const newTickets = tickets.filter(
    (ticket) => ticket.status === "New"
  ).length;

  const inProgressTickets = tickets.filter(
    (ticket) => ticket.status === "In Progress"
  ).length;

  const waitingTickets = tickets.filter(
    (ticket) => ticket.status === "Waiting"
  ).length;

  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === "Resolved"
  ).length;

  const closedTickets = tickets.filter(
    (ticket) => ticket.status === "Closed"
  ).length;

  const openTickets =
    newTickets + inProgressTickets + waitingTickets;

  const resolutionRate =
    totalTickets > 0
      ? Math.round(
          ((resolvedTickets + closedTickets) / totalTickets) * 100
        )
      : 0;

  const uniqueCustomers = new Set(
    tickets.map((ticket) => ticket.email.toLowerCase())
  ).size;

  const recentTickets = [...tickets]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5);

  const stats = [
    {
      title: "Total Tickets",
      value: totalTickets,
      icon: Ticket,
      color: "primary",
      description: "All support tickets",
    },
    {
      title: "Open Tickets",
      value: openTickets,
      icon: Clock,
      color: "warning",
      description: "Awaiting resolution",
    },
    {
      title: "Resolved Tickets",
      value: resolvedTickets + closedTickets,
      icon: CheckCircle,
      color: "success",
      description: "Successfully completed",
    },
    {
      title: "Total Customers",
      value: uniqueCustomers,
      icon: Users,
      color: "danger",
      description: "Unique customers",
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Dashboard</h2>
          <p className="text-muted mb-0">
            Welcome back! Here's your support overview.
          </p>
        </div>

        <div className="text-muted small">
          <TrendingUp size={16} className="me-1" />
          Live ticket statistics
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="row g-3 mb-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="col-12 col-md-6 col-xl-3" key={stat.title}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="text-muted small fw-medium">
                      {stat.title}
                    </span>

                    <div
                      className={`rounded-3 p-2 bg-${stat.color}-subtle text-${stat.color}`}
                    >
                      <Icon size={21} />
                    </div>
                  </div>

                  <h3 className="fw-bold mb-1">{stat.value}</h3>

                  <small className="text-muted">
                    {stat.description}
                  </small>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="row g-4">
        {/* Recent Tickets */}
        <div className="col-12 col-xl-8">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">Recent Tickets</h5>
                <span className="badge bg-danger-subtle text-danger">
                  Latest 5
                </span>
              </div>

              <div className="table-responsive">
                <table className="table align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Ticket</th>
                      <th>Customer</th>
                      <th>Priority</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentTickets.length > 0 ? (
                      recentTickets.map((ticket) => (
                        <tr key={ticket.id}>
                          <td>
                            <div className="fw-semibold">
                              {ticket.title}
                            </div>
                            <small className="text-muted">
                              #{ticket.id}
                            </small>
                          </td>

                          <td>{ticket.customer}</td>

                          <td>
                            <span
                              className={`ticket-priority priority-${ticket.priority.toLowerCase()}`}
                            >
                              {ticket.priority}
                            </span>
                          </td>

                          <td>
                            <span
                              className={`ticket-status status-${ticket.status
                                .toLowerCase()
                                .replaceAll(" ", "-")}`}
                            >
                              {ticket.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="4"
                          className="text-center text-muted py-4"
                        >
                          No tickets available.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Support Performance */}
        <div className="col-12 col-xl-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h5 className="fw-bold mb-4">Support Performance</h5>

              <div className="text-center mb-4">
                <div className="display-4 fw-bold text-danger">
                  {resolutionRate}%
                </div>
                <div className="text-muted small">
                  Resolution Rate
                </div>
              </div>

              <div className="progress mb-4" style={{ height: "10px" }}>
                <div
                  className="progress-bar bg-danger"
                  role="progressbar"
                  style={{ width: `${resolutionRate}%` }}
                  aria-valuenow={resolutionRate}
                  aria-valuemin="0"
                  aria-valuemax="100"
                />
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">New Tickets</span>
                <strong>{newTickets}</strong>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">In Progress</span>
                <strong>{inProgressTickets}</strong>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Waiting</span>
                <strong>{waitingTickets}</strong>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Resolved</span>
                <strong>{resolvedTickets}</strong>
              </div>

              <div className="d-flex justify-content-between">
                <span className="text-muted">Closed</span>
                <strong>{closedTickets}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
