import { useState } from "react";
import { useSales } from "../../../context/SalesContext";

const FollowUps = () => {
  const { leads, followUps, addFollowUp, deleteFollowUp } = useSales();

  const [form, setForm] = useState({
    leadName: "",
    date: "",
    notes: "",
    status: "Pending"
  });

  /* ===== SAVE ===== */
  const handleSave = () => {
    if (!form.leadName || !form.date) return;

    addFollowUp(form);

    setForm({
      leadName: "",
      date: "",
      notes: "",
      status: "Pending"
    });
  };

  /* ===== DELETE ===== */
  const handleDelete = (index) => {
    deleteFollowUp(index);
  };

  return (
    <div className="system-page">
      {/* HEADER */}
      <div className="system-header">
        <h2>Follow Ups</h2>
      </div>

      <div className="system-content">
        {/* FORM */}
        <div className="box">
          <h3>Add Follow Up</h3>

          <div className="modal-body">
            <select
              value={form.leadName}
              onChange={(e) =>
                setForm({ ...form, leadName: e.target.value })
              }
            >
              <option value="">Select Lead</option>
              {leads.map((lead, index) => (
                <option key={index} value={lead.name}>
                  {lead.name}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Notes"
              value={form.notes}
              onChange={(e) =>
                setForm({ ...form, notes: e.target.value })
              }
            />

            <select
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value })
              }
            >
              <option value="Pending">Pending</option>
              <option value="Done">Done</option>
            </select>

            <button className="btn primary" onClick={handleSave}>
              Add Follow Up
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-wrapper">
          <table className="system-table">
            <thead>
              <tr>
                <th>Lead</th>
                <th>Date</th>
                <th>Notes</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {followUps.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", color: "#999" }}>
                    No follow-ups available
                  </td>
                </tr>
              ) : (
                followUps.map((fu, index) => (
                  <tr key={index}>
                    <td>{fu.leadName}</td>
                    <td>{fu.date}</td>
                    <td>{fu.notes}</td>
                    <td>
                      <span className="status active">{fu.status}</span>
                    </td>
                    <td>
                      <button
                        className="btn small danger"
                        onClick={() => handleDelete(index)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FollowUps;
