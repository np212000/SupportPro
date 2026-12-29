
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Ticket,
  Filter,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const categories = [
  "Hardware Issue",
  "Software Issue",
  "Network Problem",
  "Mobile Support",
  "Security Issue",
  "Email Support",
];

const priorities = ["Critical", "High", "Medium", "Low", "Informational"];

const statuses = ["New", "In Progress", "Waiting", "Resolved", "Closed"];

const emptyForm = {
  title: "",
  description: "",
  customer: "",
  email: "",
  category: "Hardware Issue",
  priority: "Medium",
  status: "New",
  agent: "Unassigned",
};

function Tickets() {
  const { tickets, agents, addTicket, updateTicket, deleteTicket } = useApp();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        ticket.title.toLowerCase().includes(searchText) ||
        ticket.customer.toLowerCase().includes(searchText) ||
        String(ticket.id).includes(searchText);

      const matchesStatus =
        statusFilter === "All" || ticket.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || ticket.priority === priorityFilter;

      const matchesCategory =
        categoryFilter === "All" || ticket.category === categoryFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesCategory
      );
    });
  }, [tickets, search, statusFilter, priorityFilter, categoryFilter]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (ticket) => {
    setEditingId(ticket.id);
    setForm({
      title: ticket.title,
      description: ticket.description,
      customer: ticket.customer,
      email: ticket.email,
      category: ticket.category,
      priority: ticket.priority,
      status: ticket.status,
      agent: ticket.agent,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (editingId !== null) {
      updateTicket(editingId, form);
    } else {
      addTicket(form);
    }

    closeModal();
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (confirmed) {
      deleteTicket(id);
    }
  };

  const getStatusClass = (status) => {
    return `ticket-status status-${status
      .toLowerCase()
      .replaceAll(" ", "-")}`;
  };

  const getPriorityClass = (priority) => {
    return `ticket-priority priority-${priority.toLowerCase()}`;
  };

  return (
    <div className="tickets-page">
      <div className="page-heading d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Ticket Management</h2>
          <p className="text-muted mb-0">
            Create, assign, and manage customer support tickets.
          </p>
        </div>

        <button className="btn btn-danger" onClick={openAddModal}>
          <Plus size={18} className="me-1" />
          Create Ticket
        </button>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="text-muted small">Total Tickets</div>
              <h3 className="fw-bold mb-0">{tickets.length}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="text-muted small">New Tickets</div>
              <h3 className="fw-bold mb-0">
                {tickets.filter((t) => t.status === "New").length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="text-muted small">In Progress</div>
              <h3 className="fw-bold mb-0">
                {tickets.filter((t) => t.status === "In Progress").length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="text-muted small">Resolved Tickets</div>
              <h3 className="fw-bold mb-0">
                {tickets.filter((t) => t.status === "Resolved").length}
              </h3>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <div className="d-flex align-items-center gap-2 mb-3">
            <Filter size={19} />
            <h5 className="fw-bold mb-0">Search & Filters</h5>
          </div>

          <div className="row g-3">
            <div className="col-lg-3 col-md-6">
              <label className="form-label">Search Tickets</label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Search size={17} />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search title, customer or ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                {statuses.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </div>

            <div className="col-lg-3 col-md-6">
              <label className="form-label">Priority</label>
              <select
                className="form-select"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
              >
                <option value="All">All Priorities</option>
                {priorities.map((priority) => (
                  <option key={priority}>{priority}</option>
                ))}
              </select>
            </div>

            <div className="col-lg-3 col-md-6">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="All">All Categories</option>
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm mt-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">All Tickets</h5>
            <span className="text-muted small">
              Showing {filteredTickets.length} of {tickets.length} tickets
            </span>
          </div>

          <div className="table-responsive">
            <table className="table align-middle">
              <thead className="table-light">
                <tr>
                  <th>Ticket</th>
                  <th>Customer</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Assigned Agent</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredTickets.length > 0 ? (
                  filteredTickets.map((ticket) => (
                    <tr key={ticket.id}>
                      <td>
                        <div className="fw-semibold">{ticket.title}</div>
                        <small className="text-muted">#{ticket.id}</small>
                      </td>

                      <td>
                        <div>{ticket.customer}</div>
                        <small className="text-muted">{ticket.email}</small>
                      </td>

                      <td>{ticket.category}</td>

                      <td>
                        <span className={getPriorityClass(ticket.priority)}>
                          {ticket.priority}
                        </span>
                      </td>

                      <td>
                        <span className={getStatusClass(ticket.status)}>
                          {ticket.status}
                        </span>
                      </td>

                      <td>{ticket.agent}</td>

                      <td>{ticket.createdAt}</td>

                      <td>
                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-sm btn-outline-primary"
                            title="Edit ticket"
                            onClick={() => openEditModal(ticket)}
                          >
                            <Pencil size={15} />
                          </button>

                          <button
                            className="btn btn-sm btn-outline-danger"
                            title="Delete ticket"
                            onClick={() => handleDelete(ticket.id)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center py-5">
                      <Ticket size={35} className="text-muted mb-2" />
                      <p className="mb-0 text-muted">No tickets found.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="ticket-modal-backdrop">
          <div className="ticket-modal">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-bold mb-0">
                {editingId !== null ? "Edit Ticket" : "Create New Ticket"}
              </h4>

              <button
                type="button"
                className="btn btn-light btn-sm"
                onClick={closeModal}
                aria-label="Close"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Ticket Title *</label>
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter ticket title"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Description *</label>
                <textarea
                  name="description"
                  className="form-control"
                  rows="3"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the issue"
                  required
                />
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Customer Name *</label>
                  <input
                    type="text"
                    name="customer"
                    className="form-control"
                    value={form.customer}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Customer Email *</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Category</label>
                  <select
                    name="category"
                    className="form-select"
                    value={form.category}
                    onChange={handleChange}
                  >
                    {categories.map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Priority</label>
                  <select
                    name="priority"
                    className="form-select"
                    value={form.priority}
                    onChange={handleChange}
                  >
                    {priorities.map((priority) => (
                      <option key={priority}>{priority}</option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Status</label>
                  <select
                    name="status"
                    className="form-select"
                    value={form.status}
                    onChange={handleChange}
                  >
                    {statuses.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Assign Agent</label>
                  <select
                    name="agent"
                    className="form-select"
                    value={form.agent}
                    onChange={handleChange}
                  >
                    <option value="Unassigned">Unassigned</option>
                    {agents.map((agent) => (
                      <option key={agent.id} value={agent.name}>
                        {agent.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2 mt-4">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button type="submit" className="btn btn-danger">
                  {editingId !== null ? "Save Changes" : "Create Ticket"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tickets;
