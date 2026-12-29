
import { useMemo } from "react";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import {
  Ticket,
  CheckCircle,
  Clock,
  TrendingUp,
} from "lucide-react";
import { useApp } from "../context/AppContext";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

function Analytics() {
  const { tickets } = useApp();

  const totalTickets = tickets.length;

  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === "Resolved" || ticket.status === "Closed"
  ).length;

  const openTickets = tickets.filter(
    (ticket) =>
      ticket.status === "New" ||
      ticket.status === "In Progress" ||
      ticket.status === "Waiting"
  ).length;

  const resolutionRate =
    totalTickets > 0
      ? Math.round((resolvedTickets / totalTickets) * 100)
      : 0;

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
    labels.map(
      (label) =>
        tickets.filter((ticket) => ticket[property] === label).length
    );

  const statusData = useMemo(
    () => ({
      labels: statusLabels,
      datasets: [
        {
          label: "Tickets",
          data: getCounts(statusLabels, "status"),
          backgroundColor: [
            "#dc2626",
            "#f97316",
            "#eab308",
            "#16a34a",
            "#64748b",
          ],
          borderWidth: 0,
          borderRadius: 6,
        },
      ],
    }),
    [tickets]
  );

  const priorityData = useMemo(
    () => ({
      labels: priorityLabels,
      datasets: [
        {
          data: getCounts(priorityLabels, "priority"),
          backgroundColor: [
            "#dc2626",
            "#f97316",
            "#eab308",
            "#16a34a",
            "#64748b",
          ],
          borderWidth: 2,
          borderColor: "#ffffff",
        },
      ],
    }),
    [tickets]
  );

  const categoryData = useMemo(
    () => ({
      labels: categoryLabels.map((label) =>
        label.replace(" Issue", "").replace(" Problem", "").replace(" Support", "")
      ),
      datasets: [
        {
          label: "Tickets",
          data: getCounts(categoryLabels, "category"),
          backgroundColor: "#dc2626",
          borderRadius: 6,
        },
      ],
    }),
    [tickets]
  );

  const monthLabels = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const monthlyCounts = monthLabels.map((_, monthIndex) =>
    tickets.filter((ticket) => {
      if (!ticket.createdAt) return false;
      const date = new Date(ticket.createdAt);
      return (
        !Number.isNaN(date.getTime()) &&
        date.getMonth() === monthIndex
      );
    }).length
  );

  const monthlyData = {
    labels: monthLabels,
    datasets: [
      {
        label: "Tickets Created",
        data: monthlyCounts,
        borderColor: "#dc2626",
        backgroundColor: "rgba(220, 38, 38, 0.12)",
        fill: true,
        tension: 0.4,
        pointRadius: 4,
      },
    ],
  };

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="page-content">
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Ticket Analytics</h3>
        <p className="text-muted mb-0">
          Monitor support performance and ticket statistics.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm analytics-card">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted small mb-2">Total Tickets</p>
                  <h3 className="fw-bold mb-0">{totalTickets}</h3>
                </div>
                <div className="analytics-icon bg-danger-subtle text-danger">
                  <Ticket size={23} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm analytics-card">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted small mb-2">Resolved Tickets</p>
                  <h3 className="fw-bold mb-0">{resolvedTickets}</h3>
                </div>
                <div className="analytics-icon bg-success-subtle text-success">
                  <CheckCircle size={23} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm analytics-card">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted small mb-2">Open Tickets</p>
                  <h3 className="fw-bold mb-0">{openTickets}</h3>
                </div>
                <div className="analytics-icon bg-warning-subtle text-warning">
                  <Clock size={23} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm analytics-card">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted small mb-2">Resolution Rate</p>
                  <h3 className="fw-bold mb-0">{resolutionRate}%</h3>
                </div>
                <div className="analytics-icon bg-primary-subtle text-primary">
                  <TrendingUp size={23} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-xl-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Ticket Status Distribution</h5>
              <div className="analytics-chart">
                <Doughnut
                  data={statusData}
                  options={{
                    ...commonOptions,
                    cutout: "65%",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-xl-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Tickets by Priority</h5>
              <div className="analytics-chart">
                <Doughnut
                  data={priorityData}
                  options={{
                    ...commonOptions,
                    cutout: "65%",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-xl-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Tickets by Category</h5>
              <div className="analytics-chart">
                <Bar
                  data={categoryData}
                  options={{
                    ...commonOptions,
                    indexAxis: "y",
                    scales: {
                      x: {
                        beginAtZero: true,
                        ticks: { precision: 0 },
                      },
                    },
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-xl-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Monthly Ticket Trends</h5>
              <div className="analytics-chart">
                <Line
                  data={monthlyData}
                  options={{
                    ...commonOptions,
                    scales: {
                      y: {
                        beginAtZero: true,
                        ticks: { precision: 0 },
                      },
                    },
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
