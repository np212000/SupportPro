
import { useMemo, useState } from "react";
import { Plus, Search, Pencil, UserRound, X, Users } from "lucide-react";
import { useApp } from "../context/AppContext";

const emptyForm = {
  name: "",
  email: "",
  role: "Support Agent",
  status: "Active",
};

function Agents() {
  const { agents, tickets, addAgent, updateAgent } = useApp();

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filteredAgents = useMemo(() => {
    const query = search.toLowerCase();

    return agents.filter(
      (agent) =>
        agent.name.toLowerCase().includes(query) ||
        agent.email.toLowerCase().includes(query) ||
        agent.role.toLowerCase().includes(query)
    );
  }, [agents, search]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (agent) => {
    setEditingId(agent.id);
    setForm({
      name: agent.name,
      email: agent.email,
      role: agent.role,
      status: agent.status,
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

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const duplicate = agents.some(
      (agent) =>
        agent.email.toLowerCase() === form.email.toLowerCase() &&
        agent.id !== editingId
    );

    if (duplicate) {
      alert("An agent with this email already exists.");
      return;
    }

    if (editingId !== null) {
      updateAgent(editingId, form);
    } else {
      addAgent(form);
    }

    closeModal();
  };

  const getAssignedCount = (agentName) =>
    tickets.filter((ticket) => ticket.agent === agentName).length;

  const activeAgents = agents.filter(
    (agent) => agent.status === "Active"
  ).length;

  const totalAssigned = tickets.filter(
    (ticket) => ticket.agent !== "Unassigned"
  ).length;

  return (
    <div className="agents-page">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Agent Management</h2>
          <p className="text-muted mb-0">
            Manage your support team and agent assignments.
          </p>
        </div>

        <button className="btn btn-danger" onClick={openAddModal}>
          <Plus size={18} className="me-1" />
          Add Agent
        </button>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="text-muted small">Total Agents</div>
              <h3 className="fw-bold mb-0">{agents.length}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="text-muted small">Active Agents</div>
              <h3 className="fw-bold mb-0">{activeAgents}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="text-muted small">Assigned Tickets</div>
              <h3 className="fw-bold mb-0">{totalAssigned}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h5 className="fw-bold mb-3">Support Team</h5>

          <div className="input-group agent-search mb-4">
            <span className="input-group-text bg-white">
              <Search size={17} />
            </span>

            <input
              className="form-control"
              placeholder="Search agents by name, email or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="row g-3">
            {filteredAgents.length > 0 ? (
              filteredAgents.map((agent) => {
                const assigned = getAssignedCount(agent.name);

                const resolved = tickets.filter(
                  (ticket) =>
                    ticket.agent === agent.name &&
                    ["Resolved", "Closed"].includes(ticket.status)
                ).length;

                return (
                  <div className="col-xl-4 col-md-6" key={agent.id}>
                    <div className="card agent-card h-100">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start">
                          <div className="d-flex align-items-center gap-3">
                            <div className="agent-avatar">
                              {agent.name.charAt(0).toUpperCase()}
                            </div>

                            <div>
                              <h6 className="fw-bold mb-1">
                                {agent.name}
                              </h6>
                              <span className="text-muted small">
                                {agent.role}
                              </span>
                            </div>
                          </div>

                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => openEditModal(agent)}
                            title="Edit agent"
                          >
                            <Pencil size={15} />
                          </button>
                        </div>

                        <div className="text-muted small mt-3">
                          {agent.email}
                        </div>

                        <div className="mt-3">
                          <span
                            className={`badge ${
                              agent.status === "Active"
                                ? "bg-success-subtle text-success"
                                : "bg-secondary-subtle text-secondary"
                            }`}
                          >
                            {agent.status}
                          </span>
                        </div>

                        <hr />

                        <div className="row text-center">
                          <div className="col-6">
                            <h5 className="fw-bold mb-0">{assigned}</h5>
                            <small className="text-muted">
                              Assigned
                            </small>
                          </div>

                          <div className="col-6">
                            <h5 className="fw-bold mb-0">{resolved}</h5>
                            <small className="text-muted">
                              Resolved
                            </small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-12 text-center text-muted py-5">
                <Users size={35} className="mb-2" />
                <p>No agents found.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="ticket-modal-backdrop">
          <div className="ticket-modal">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-bold mb-0">
                {editingId !== null ? "Edit Agent" : "Add New Agent"}
              </h4>

              <button
                className="btn btn-light btn-sm"
                onClick={closeModal}
                type="button"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Full Name *</label>
                <input
                  name="name"
                  className="form-control"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email *</label>
                <input
                  name="email"
                  type="email"
                  className="form-control"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Role</label>
                <select
                  name="role"
                  className="form-select"
                  value={form.role}
                  onChange={handleChange}
                >
                  <option>Support Agent</option>
                  <option>Senior Support Agent</option>
                  <option>Junior Support Agent</option>
                  <option>Technical Support Specialist</option>
                  <option>Team Leader</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="form-label">Status</label>
                <select
                  name="status"
                  className="form-select"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button type="submit" className="btn btn-danger">
                  {editingId !== null ? "Save Changes" : "Add Agent"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Agents;
