import { useState } from "react";
import { useSales } from "../../../context/SalesContext";
import { CUSTOMER_STATUS_OPTIONS } from "../../../constants/masterData";
import { hasRequiredFields } from "../../../utils/validation";
import { 
  FiPlus, FiEdit2, FiTrash2, FiUser, FiMail, FiPhone, 
  FiBriefcase, FiUsers, FiX, FiCheck, FiFilter,
  FiSearch, FiTrendingUp, FiStar, FiDollarSign
} from "react-icons/fi";
import "../../../assets/style/Customers.css";
const Customers = () => {
  /* ===== CONTEXT ===== */
  const {
    customers,
    addCustomer,
    updateCustomer,
    deleteCustomer
  } = useSales();

  /* ===== LOCAL UI STATE ===== */
  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: ""
  });

  /* ===== FILTERED CUSTOMERS ===== */
  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = 
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm);
    
    const matchesStatus = filterStatus === "all" || customer.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  /* ===== SAVE ===== */
  const handleSave = () => {
    if (!hasRequiredFields(form, ["name", "status"])) {
      return;
    }

    if (editIndex !== null) {
      updateCustomer(editIndex, form);
    } else {
      addCustomer(form);
    }

    setShowModal(false);
    setEditIndex(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      company: "",
      status: ""
    });
  };

  /* ===== EDIT ===== */
  const handleEdit = (index) => {
    setForm(customers[index]);
    setEditIndex(index);
    setShowModal(true);
  };

  /* ===== DELETE ===== */
  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      deleteCustomer(index);
    }
  };

  /* ===== CANCEL ===== */
  const handleCancel = () => {
    setShowModal(false);
    setEditIndex(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      company: "",
      status: ""
    });
  };

  /* ===== GET STATUS COLOR ===== */
  const getStatusColor = (status) => {
    switch(status.toLowerCase()) {
      case "active": return "#10b981";
      case "inactive": return "#ef4444";
      case "prospect": return "#8b5cf6";
      case "lead": return "#0ea5e9";
      case "vip": return "#f59e0b";
      case "churned": return "#6b7280";
      default: return "#6b7280";
    }
  };

  /* ===== CALCULATE STATS ===== */
  const activeCustomers = customers.filter(c => c.status === "active").length;
  const vipCustomers = customers.filter(c => c.status === "vip").length;

  return (
    <div className="customers-jsx">
      {/* ===== HEADER ===== */}
      <div className="customers-header-jsx">
        <div className="customers-header-content-jsx">
          <h1 className="customers-title-jsx">
            <FiUsers className="customers-header-icon-jsx" />
            Customer Management
          </h1>
          <p className="customers-subtitle-jsx">
            Manage and nurture your customer relationships
          </p>
        </div>
      </div>

      <div className="customers-content-jsx">
        {/* ===== STATS CARDS ===== */}
        <div className="customers-stats-container-jsx">
          <div className="customers-stat-card-jsx" style={{ '--customers-card-color': '#0ea5e9' }}>
            <div className="customers-stat-icon-jsx">
              <FiUsers />
            </div>
            <div className="customers-stat-info-jsx">
              <h3>{customers.length}</h3>
              <p>Total Customers</p>
            </div>
          </div>
          
          <div className="customers-stat-card-jsx" style={{ '--customers-card-color': '#10b981' }}>
            <div className="customers-stat-icon-jsx">
              <FiCheck />
            </div>
            <div className="customers-stat-info-jsx">
              <h3>{activeCustomers}</h3>
              <p>Active Customers</p>
            </div>
          </div>
          
          <div className="customers-stat-card-jsx" style={{ '--customers-card-color': '#f59e0b' }}>
            <div className="customers-stat-icon-jsx">
              <FiStar />
            </div>
            <div className="customers-stat-info-jsx">
              <h3>{vipCustomers}</h3>
              <p>VIP Customers</p>
            </div>
          </div>
          
          <div className="customers-stat-card-jsx" style={{ '--customers-card-color': '#8b5cf6' }}>
            <div className="customers-stat-icon-jsx">
              <FiTrendingUp />
            </div>
            <div className="customers-stat-info-jsx">
              <h3>{((activeCustomers / Math.max(customers.length, 1)) * 100).toFixed(1)}%</h3>
              <p>Active Rate</p>
            </div>
          </div>
        </div>

        {/* ===== ACTION BAR ===== */}
        <div className="customers-actions-jsx">
          <div className="customers-search-filter-jsx">
            <div className="customers-search-box-jsx">
              <FiSearch className="customers-search-icon-jsx" />
              <input
                type="text"
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="customers-search-input-jsx"
              />
            </div>
            
            <div className="customers-filter-box-jsx">
              <FiFilter className="customers-filter-icon-jsx" />
              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="customers-filter-select-jsx"
              >
                <option value="all">All Status</option>
                {CUSTOMER_STATUS_OPTIONS.map((status, index) => (
                  <option key={index} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="customers-action-buttons-jsx">
            <button
              className="customers-primary-btn-jsx"
              onClick={() => setShowModal(true)}
            >
              <FiPlus className="customers-btn-icon-jsx" />
              Add Customer
            </button>
          </div>
        </div>

        {/* ===== TABLE ===== */}
        <div className="customers-table-container-jsx">
          <div className="customers-table-card-jsx">
            <table className="customers-table-jsx">
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Contact Info</th>
                  <th>Company</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="customers-empty-state-jsx">
                      <div className="customers-empty-content-jsx">
                        <FiUsers className="customers-empty-icon-jsx" />
                        <p>No customers found</p>
                        {searchTerm && (
                          <button 
                            className="customers-clear-search-btn-jsx"
                            onClick={() => setSearchTerm("")}
                          >
                            Clear search
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredCustomers.map((customer, index) => (
                    <tr key={index} className="customers-table-row-jsx">
                      <td>
                        <div className="customers-info-jsx">
                          <div className="customers-avatar-jsx">
                            {customer.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="customers-name-jsx">{customer.name}</div>
                            <div className="customers-date-jsx">Customer</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="customers-contact-info-jsx">
                          {customer.email && (
                            <div className="customers-contact-item-jsx">
                              <FiMail className="customers-contact-icon-jsx" />
                              <span>{customer.email}</span>
                            </div>
                          )}
                          {customer.phone && (
                            <div className="customers-contact-item-jsx">
                              <FiPhone className="customers-contact-icon-jsx" />
                              <span>{customer.phone}</span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="customers-company-badge-jsx">
                          <FiBriefcase className="customers-company-icon-jsx" />
                          {customer.company || "Individual"}
                        </div>
                      </td>
                      <td>
                        <span 
                          className="customers-status-badge-jsx"
                          style={{ 
                            backgroundColor: `${getStatusColor(customer.status)}15`, 
                            color: getStatusColor(customer.status) 
                          }}
                        >
                          {customer.status}
                          {customer.status === "vip" && (
                            <FiStar className="customers-vip-icon-jsx" />
                          )}
                        </span>
                      </td>
                      <td>
                        <div className="customers-action-buttons-cell-jsx">
                          <button
                            className="customers-edit-btn-jsx"
                            onClick={() => handleEdit(index)}
                            title="Edit"
                          >
                            <FiEdit2 />
                          </button>
                          <button
                            className="customers-delete-btn-jsx"
                            onClick={() => handleDelete(index)}
                            title="Delete"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ===== MODAL ===== */}
        {showModal && (
          <div className="customers-modal-overlay-jsx" onClick={handleCancel}>
            <div className="customers-modal-container-jsx" onClick={(e) => e.stopPropagation()}>
              <div className="customers-modal-card-jsx">
                <div className="customers-modal-header-jsx">
                  <div className="customers-modal-title-jsx">
                    <h3>
                      {editIndex !== null ? (
                        <>
                          <FiEdit2 className="customers-modal-icon-jsx" />
                          Edit Customer
                        </>
                      ) : (
                        <>
                          <FiPlus className="customers-modal-icon-jsx" />
                          Add New Customer
                        </>
                      )}
                    </h3>
                    <p className="customers-modal-subtitle-jsx">
                      {editIndex !== null 
                        ? "Update customer information" 
                        : "Enter customer details to add to the system"
                      }
                    </p>
                  </div>
                  <button className="customers-modal-close-jsx" onClick={handleCancel}>
                    <FiX />
                  </button>
                </div>

                <div className="customers-modal-body-jsx">
                  <div className="customers-form-group-jsx">
                    <label>
                      <FiUser className="customers-input-icon-jsx" />
                      Customer Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Enter full name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="customers-form-input-jsx"
                    />
                  </div>

                  <div className="customers-form-group-jsx">
                    <label>
                      <FiMail className="customers-input-icon-jsx" />
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="Enter email address"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="customers-form-input-jsx"
                    />
                  </div>

                  <div className="customers-form-group-jsx">
                    <label>
                      <FiPhone className="customers-input-icon-jsx" />
                      Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="Enter phone number"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="customers-form-input-jsx"
                    />
                  </div>

                  <div className="customers-form-group-jsx">
                    <label>
                      <FiBriefcase className="customers-input-icon-jsx" />
                      Company
                    </label>
                    <input
                      type="text"
                      placeholder="Enter company name"
                      value={form.company}
                      onChange={(e) =>
                        setForm({ ...form, company: e.target.value })
                      }
                      className="customers-form-input-jsx"
                    />
                  </div>

                  <div className="customers-form-group-jsx">
                    <label>
                      <FiUsers className="customers-input-icon-jsx" />
                      Status *
                    </label>
                    <select
                      value={form.status}
                      onChange={(e) =>
                        setForm({ ...form, status: e.target.value })
                      }
                      className="customers-form-select-jsx"
                    >
                      <option value="">Select Status</option>
                      {CUSTOMER_STATUS_OPTIONS.map((status, index) => (
                        <option key={index} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="customers-modal-footer-jsx">
                  <button className="customers-secondary-btn-jsx" onClick={handleCancel}>
                    Cancel
                  </button>
                  <button className="customers-primary-btn-jsx" onClick={handleSave}>
                    {editIndex !== null ? "Update Customer" : "Add Customer"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Customers;