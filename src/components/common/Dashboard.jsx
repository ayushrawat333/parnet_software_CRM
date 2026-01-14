import {
  FaUsers,
  FaUserPlus,
  FaChartLine,
  FaCheckCircle,
  FaPlus,
  FaTimes,
  FaUser,
  FaTag,
  FaUserTie,
} from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { MdModeEdit } from "react-icons/md";
import "../../assets/style/Dashboard.css";
import { useState } from "react";
import { useCustomer } from "../Context/CounterProvider.jsx";

const Dashboard = () => {
  // const [clients, setClients] = useState([
  //   { name: "Ayush", status: "new", assigned: "Sales" }
  // ]);
  const { customers, setCustomers } = useCustomer();

  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    status: "",
    assigned: ""
  });

  /* =======================
     Modal Handlers
  ======================= */
  const openAddModal = () => {
    setIsEdit(false);
    setFormData({ name: "", status: "", assigned: "" });
    setShowModal(true);
  };

  const openEditModal = (client, index) => {
    setIsEdit(true);
    setEditIndex(index);
    setFormData(client);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setIsEdit(false);
    setEditIndex(null);
  };

  const handleSave = () => {
    if (isEdit) {
      const updated = customers.map((c, i) =>
        i === editIndex ? formData : c
      );
      setCustomers(updated);
    } else {
      setCustomers([...customers, formData]);
    }
    closeModal();
  };
  const handleDelte=(c)=>{
    const filtered=customers.filter((customers)=>customers.name!==c.name)
    setCustomers(filtered)
  }
  return (
    <div className="dashboard">
      <h2 className="dashboard-title">📊 CRM Dashboard</h2>

      {/* ================= Cards ================= */}
      <div className="cards">
        <div className="card">
          <FaUsers className="card-icon" />
          <div>
            <p>Total Customers</p>
            <h3>{customers.length}</h3>
          </div>
        </div>

        <div className="card">
          <FaChartLine className="card-icon" />
          <div>
            <p>Total Leads</p>
            <h3>85</h3>
          </div>
        </div>

        <div className="card">
          <FaUserPlus className="card-icon" />
          <div>
            <p>New Leads</p>
            <h3>20</h3>
          </div>
        </div>

        <div className="card">
          <FaCheckCircle className="card-icon" />
          <div>
            <p>Converted Leads</p>
            <h3>15</h3>
          </div>
        </div>
      </div>

      {/* ================= Table ================= */}
      <h3 className="section-title">Recent Leads</h3>
      <table className="leads-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Department</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c, index) => (
            <tr key={index}>
              <td>{c.name}</td>
              <td className={`status ${c.status}`}>{c.status}</td>
              <td>{c.assigned}</td>
              <td>
                <button
                  className="edit-btn"
                  onClick={() => openEditModal(c, index)}
                >
                  <MdModeEdit />
                </button>
              </td>
              <td>
                <button className="delete-btn" onClick={()=>handleDelte(c)}>
                  <MdDelete />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ================= Actions ================= */}
      <div className="actions">
        <button className="btn primary" onClick={openAddModal}>
          <FaPlus /> Add Customer
        </button>
      </div>

      {/* ================= Modal ================= */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{isEdit ? "Edit Customer" : "Add Customer"}</h3>
              <FaTimes className="close-icon" onClick={closeModal} />
            </div>

            <div className="input-group">
              <FaUser className="input-icon" />
              <input
                placeholder="Customer Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div className="input-group">
              <FaTag className="input-icon" />
              <input
                placeholder="Status"
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              />
            </div>

            <div className="input-group">
              <FaUserTie className="input-icon" />
              <input
                placeholder="Assigned To"
                value={formData.assigned}
                onChange={(e) =>
                  setFormData({ ...formData, assigned: e.target.value })
                }
              />
            </div>

            <div className="modal-actions">
              <button className="btn primary" onClick={handleSave}>
                {isEdit ? "Update" : "Save"}
              </button>
              <button className="btn secondary" onClick={closeModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
