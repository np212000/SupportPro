
import { useMemo, useState } from "react";
import { Plus, Search, Pencil, UserRound, X, Eye } from "lucide-react";
import { useApp } from "../context/AppContext";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  status: "Active",
};

function Customers() {
  const {
    customers,
    tickets,
    addCustomer,
    updateCustomer,
    deleteCustomer,
  } = useApp();

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const query = search.toLowerCase();

      return (
        customer.name.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query) ||
        customer.company.toLowerCase().includes(query)
      );
    });
  }, [customers, search]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (customer) => {
    setEditingId(customer.id);
    setForm({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      company: customer.company,
      status: customer.status,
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

    const duplicate = customers.some(
      (customer) =>
        customer.email.toLowerCase() === form.email.toLowerCase() &&
        customer.id !== editingId
    );

    if (duplicate) {
      alert("A customer with this email already exists.");
      return;
    }

    if (editingId !== null) {
      updateCustomer(editingId, form);
    } else {
      addCustomer(form);
    }

    closeModal();
  };

  const handleDeactivate = (customer) => {
    const confirmed = window.confirm(
      `Are you sure you want to deactivate ${customer.name}?`
    );

    if (confirmed) {
      deleteCustomer(customer.id);
    }
  };

  const customerTickets = (email) =>
    tickets.filter(
      (ticket) => ticket.email.toLowerCase() === email.toLowerCase()
    );

  return (
    <div className="customers-page">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Customer Management</h2>
          <p className="text-muted mb-0">
            Manage customer profiles and support history.
          </p>
        </div>

        <button className="btn btn-danger" onClick={openAddModal}>
          <Plus size={18} className="me-1" />
          Add Customer
        </button>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="text-muted small">Total Customers</div>
              <h3 className="fw-bold mb-0">{customers.length}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="text-muted small">Active Customers</div>
              <h3 className="fw-bold mb-0">
                {customers.filter((c) => c.status === "Active").length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="text-muted small">Inactive Customers</div>
              <h3 className="fw-bold mb-0">
                {customers.filter((c) => c.status === "Inactive").length}
              </h3>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <div className="mb-3">
            <h5 className="fw-bold mb-3">Customer Directory</h5>

            <div className="input-group customer-search">
              <span className="input-group-text bg-white">
                <Search size={17} />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search by name, email or company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="table-responsive">
            <table className="table align-middle">
              <thead className="table-light">
                <tr>
                  <th>Customer</th>
                  <th>Contact</th>
                  <th>Company</th>
                  <th>Tickets</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div className="customer-avatar">
                            {customer.name.charAt(0).toUpperCase()}
                          </div>
                          <strong>{customer.name}</strong>
                        </div>
                      </td>

                      <td>
                        <div>{customer.email}</div>
                        <small className="text-muted">
                          {customer.phone || "No phone"}
                        </small>
                      </td>

                      <td>{customer.company || "Not provided"}</td>

                      <td>
                        <span className="badge bg-danger-subtle text-danger">
                          {customerTickets(customer.email).length}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`badge ${
                            customer.status === "Active"
                              ? "bg-success-subtle text-success"
                              : "bg-secondary-subtle text-secondary"
                          }`}
                        >
                          {customer.status}
                        </span>
                      </td>

                      <td>{customer.joinedAt}</td>

                      <td>
                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-sm btn-outline-info"
                            title="View customer history"
                            onClick={() => setSelectedCustomer(customer)}
                          >
                            <Eye size={15} />
                          </button>

                          <button
                            className="btn btn-sm btn-outline-primary"
                            title="Edit customer"
                            onClick={() => openEditModal(customer)}
                          >
                            <Pencil size={15} />
                          </button>

                          {customer.status === "Active" && (
                            <button
                              className="btn btn-sm btn-outline-danger"
                              title="Deactivate customer"
                              onClick={() => handleDeactivate(customer)}
                            >
                              <UserRound size={15} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-5 text-muted">
                      No customers found.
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
                {editingId !== null ? "Edit Customer" : "Add Customer"}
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
                <label className="form-label">Email Address *</label>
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
                <label className="form-label">Phone Number</label>
                <input
                  name="phone"
                  className="form-control"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Company</label>
                <input
                  name="company"
                  className="form-control"
                  value={form.company}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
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
                  {editingId !== null ? "Save Changes" : "Add Customer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedCustomer && (
        <div className="ticket-modal-backdrop">
          <div className="ticket-modal">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h4 className="fw-bold mb-1">
                  {selectedCustomer.name}
                </h4>
                <p className="text-muted mb-0">
                  Customer Ticket History
                </p>
              </div>

              <button
                className="btn btn-light btn-sm"
                onClick={() => setSelectedCustomer(null)}
              >
                <X size={19} />
              </button>
            </div>

            <div className="mb-3">
              <strong>Email:</strong> {selectedCustomer.email}
            </div>

            <div className="mb-3">
              <strong>Phone:</strong>{" "}
              {selectedCustomer.phone || "Not provided"}
            </div>

            <div className="mb-3">
              <strong>Company:</strong>{" "}
              {selectedCustomer.company || "Not provided"}
            </div>

            <hr />

            <h6 className="fw-bold mb-3">Support Tickets</h6>

            {customerTickets(selectedCustomer.email).length > 0 ? (
              customerTickets(selectedCustomer.email).map((ticket) => (
                <div
                  className="border rounded-3 p-3 mb-2"
                  key={ticket.id}
                >
                  <div className="fw-semibold">{ticket.title}</div>
                  <small className="text-muted">
                    #{ticket.id} · {ticket.status} · {ticket.priority}
                  </small>
                </div>
              ))
            ) : (
              <p className="text-muted">No support tickets yet.</p>
            )}

            <div className="text-end mt-3">
              <button
                className="btn btn-danger"
                onClick={() => setSelectedCustomer(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Customers;
