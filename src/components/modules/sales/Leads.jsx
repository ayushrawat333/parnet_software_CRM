import { useState } from "react";
import { useSales } from "../../../context/SalesContext";
import { 
  LEAD_STATUS_OPTIONS, 
  LEAD_SOURCE_OPTIONS 
} from "../../../constants/masterData";
import { hasRequiredFields } from "../../../utils/validation";
import { canAccess } from "../../../utils/permissions";
import { PERMISSIONS } from "../../../constants/permissions";
import { 
  FiPlus, FiEdit2, FiTrash2, FiUser, FiMail, FiPhone, 
  FiGlobe, FiTrendingUp, FiX, FiCheck, FiFilter,
  FiSearch, FiDownload, FiBarChart2
} from "react-icons/fi";
import "../../../assets/style/table.css";

const Leads = () => {
  /* ===== CONTEXT ===== */
  const { leads, addLead, updateLead, deleteLead } = useSales();

  /* ===== ROLE ===== */
  const role = localStorage.getItem("role") || "admin";

  /* ===== LOCAL UI STATE ===== */
  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    source: "",
    status: ""
  });

  /* ===== FILTERED LEADS ===== */
  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.phone.includes(searchTerm);
    
    const matchesStatus = filterStatus === "all" || lead.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  /* ===== SAVE ===== */
  const handleSaveLead = () => {
    if (!hasRequiredFields(formData, ["name", "source", "status"])) {
      return;
    }

    if (editIndex !== null) {
      updateLead(editIndex, formData);
    } else {
      addLead(formData);
    }

    setShowModal(false);
    setEditIndex(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      source: "",
      status: ""
    });
  };

  /* ===== DELETE ===== */
  const handleDeleteLead = (index) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      deleteLead(index);
    }
  };

  /* ===== EDIT ===== */
  const handleEditLead = (index) => {
    setEditIndex(index);
    setFormData(leads[index]);
    setShowModal(true);
  };

  /* ===== CANCEL ===== */
  const handleCancel = () => {
    setShowModal(false);
    setEditIndex(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      source: "",
      status: ""
    });
  };

  /* ===== GET STATUS COLOR ===== */
  const getStatusColor = (status) => {
    switch(status.toLowerCase()) {
      case "new": return "#4f46e5";
      case "contacted": return "#0ea5e9";
      case "qualified": return "#6ee2bc";
      case "proposal": return "#f59e0b";
      case "negotiation": return "#8b5cf6";
      case "closed": return "#6b7280";
      default: return "#6b7280";
    }
  };

  return (
    <div className="leads-jsx">
      {/* ===== HEADER ===== */}
      <div className="leads-header-jsx">
        <div className="leads-header-content-jsx">
          <h1 className="leads-title-jsx">
            <FiTrendingUp className="leads-header-icon-jsx" />
            Lead Management
          </h1>
          <p className="leads-subtitle-jsx">
            Track and manage your sales leads in one place
          </p>
        </div>
      </div>

      <div className="leads-content-jsx">
        {/* ===== STATS CARDS ===== */}
        <div className="leads-stats-container-jsx">
          <div className="leads-stat-card-jsx" style={{ '--leads-card-color': '#423cb7' }}>
            <div className="leads-stat-icon-jsx">
              <FiUser />
            </div>
            <div className="leads-stat-info-jsx">
              <h3>{leads.length}</h3>
              <p>Total Leads</p>
            </div>
          </div>
          
          <div className="leads-stat-card-jsx" style={{ '--leads-card-color': '#10b981' }}>
            <div className="leads-stat-icon-jsx">
              <FiCheck />
            </div>
            <div className="leads-stat-info-jsx">
              <h3>{leads.filter(l => l.status === "qualified").length}</h3>
              <p>Qualified Leads</p>
            </div>
          </div>
          
          <div className="leads-stat-card-jsx" style={{ '--leads-card-color': '#0ea5e9' }}>
            <div className="leads-stat-icon-jsx">
              <FiMail />
            </div>
            <div className="leads-stat-info-jsx">
              <h3>{leads.filter(l => l.status === "contacted").length}</h3>
              <p>Contacted</p>
            </div>
          </div>
          
          <div className="leads-stat-card-jsx" style={{ '--leads-card-color': '#f59e0b' }}>
            <div className="leads-stat-icon-jsx">
              <FiBarChart2 />
            </div>
            <div className="leads-stat-info-jsx">
              <h3>{((leads.filter(l => l.status === "qualified").length / Math.max(leads.length, 1)) * 100).toFixed(1)}%</h3>
              <p>Conversion Rate</p>
            </div>
          </div>
        </div>

        {/* ===== ACTION BAR ===== */}
        <div className="leads-actions-jsx">
          <div className="leads-search-filter-jsx">
            <div className="leads-search-box-jsx">
              <FiSearch className="leads-search-icon-jsx" />
              <input
                type="text"
                placeholder="Search leads..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="leads-search-input-jsx"
              />
            </div>
            
            <div className="leads-filter-box-jsx">
              <FiFilter className="leads-filter-icon-jsx" />
              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="leads-filter-select-jsx"
              >
                <option value="all">All Status</option>
                {LEAD_STATUS_OPTIONS.map((status, index) => (
                  <option key={index} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="leads-action-buttons-jsx">
            <button className="leads-export-btn-jsx">
              <FiDownload className="leads-btn-icon-jsx" />
              Export
            </button>
            
            {canAccess(role, PERMISSIONS.CREATE_LEADS) && (
              <button
                className="leads-primary-btn-jsx"
                onClick={() => setShowModal(true)}
              >
                <FiPlus className="leads-btn-icon-jsx" />
                Add Lead
              </button>
            )}
          </div>
        </div>

        {/* ===== TABLE ===== */}
        <div className="leads-table-container-jsx">
          <div className="leads-table-card-jsx">
            <table className="leads-table-jsx">
              <thead>
                <tr>
                  <th>Lead Name</th>
                  <th>Contact Info</th>
                  <th>Source</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="leads-empty-state-jsx">
                      <div className="leads-empty-content-jsx">
                        <FiUser className="leads-empty-icon-jsx" />
                        <p>No leads found</p>
                        {searchTerm && (
                          <button 
                            className="leads-clear-search-btn-jsx"
                            onClick={() => setSearchTerm("")}
                          >
                            Clear search
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead, index) => (
                    <tr key={index} className="leads-table-row-jsx">
                      <td>
                        <div className="leads-info-jsx">
                          <div className="leads-avatar-jsx">
                            {lead.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="leads-name-jsx">{lead.name}</div>
                            <div className="leads-date-jsx">Added recently</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="leads-contact-info-jsx">
                          {lead.email && (
                            <div className="leads-contact-item-jsx">
                              <FiMail className="leads-contact-icon-jsx" />
                              <span>{lead.email}</span>
                            </div>
                          )}
                          {lead.phone && (
                            <div className="leads-contact-item-jsx">
                              <FiPhone className="leads-contact-icon-jsx" />
                              <span>{lead.phone}</span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="leads-source-badge-jsx">
                          <FiGlobe className="leads-source-icon-jsx" />
                          {lead.source}
                        </div>
                      </td>
                      <td>
                        <span 
                          className="leads-status-badge-jsx"
                          style={{ 
                            backgroundColor: `${getStatusColor(lead.status)}15`, 
                            color: getStatusColor(lead.status) 
                          }}
                        >
                          {lead.status}
                        </span>
                      </td>
                      <td>
                        <div className="leads-action-buttons-cell-jsx">
                          {canAccess(role, PERMISSIONS.EDIT_LEADS) && (
                            <button
                              className="leads-edit-btn-jsx"
                              onClick={() => handleEditLead(index)}
                              title="Edit"
                            >
                              <FiEdit2 />
                            </button>
                          )}

                          {canAccess(role, PERMISSIONS.DELETE_LEADS) && (
                            <button
                              className="leads-delete-btn-jsx"
                              onClick={() => handleDeleteLead(index)}
                              title="Delete"
                            >
                              <FiTrash2 />
                            </button>
                          )}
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
          <div className="leads-modal-overlay-jsx" onClick={handleCancel}>
            <div className="leads-modal-container-jsx" onClick={(e) => e.stopPropagation()}>
              <div className="leads-modal-card-jsx">
                <div className="leads-modal-header-jsx">
                  <div className="leads-modal-title-jsx">
                    <h3>
                      {editIndex !== null ? (
                        <>
                          <FiEdit2 className="leads-modal-icon-jsx" />
                          Edit Lead
                        </>
                      ) : (
                        <>
                          <FiPlus className="leads-modal-icon-jsx" />
                          Add New Lead
                        </>
                      )}
                    </h3>
                    <p className="leads-modal-subtitle-jsx">
                      {editIndex !== null 
                        ? "Update lead information" 
                        : "Enter lead details to add to the system"
                      }
                    </p>
                  </div>
                  <button className="leads-modal-close-jsx" onClick={handleCancel}>
                    <FiX />
                  </button>
                </div>

                <div className="leads-modal-body-jsx">
                  <div className="leads-form-group-jsx">
                    <label>
                      <FiUser className="leads-input-icon-jsx" />
                      Lead Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Enter full name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          name: e.target.value
                        })
                      }
                      className="leads-form-input-jsx"
                    />
                  </div>

                  <div className="leads-form-group-jsx">
                    <label>
                      <FiMail className="leads-input-icon-jsx" />
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="Enter email address"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          email: e.target.value
                        })
                      }
                      className="leads-form-input-jsx"
                    />
                  </div>

                  <div className="leads-form-group-jsx">
                    <label>
                      <FiPhone className="leads-input-icon-jsx" />
                      Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          phone: e.target.value
                        })
                      }
                      className="leads-form-input-jsx"
                    />
                  </div>

                  <div className="leads-form-row-jsx">
                    <div className="leads-form-group-jsx">
                      <label>
                        <FiGlobe className="leads-input-icon-jsx" />
                        Source *
                      </label>
                      <select
                        value={formData.source}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            source: e.target.value
                          })
                        }
                        className="leads-form-select-jsx"
                      >
                        <option value="">Select Source</option>
                        {LEAD_SOURCE_OPTIONS.map((src, index) => (
                          <option key={index} value={src}>
                            {src}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="leads-form-group-jsx">
                      <label>
                        <FiTrendingUp className="leads-input-icon-jsx" />
                        Status *
                      </label>
                      <select
                        value={formData.status}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            status: e.target.value
                          })
                        }
                        className="leads-form-select-jsx"
                      >
                        <option value="">Select Status</option>
                        {LEAD_STATUS_OPTIONS.map((status, index) => (
                          <option key={index} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="leads-modal-footer-jsx">
                  <button className="leads-secondary-btn-jsx" onClick={handleCancel}>
                    Cancel
                  </button>
                  <button className="leads-primary-btn-jsx" onClick={handleSaveLead}>
                    {editIndex !== null ? "Update Lead" : "Add Lead"}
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

export default Leads;