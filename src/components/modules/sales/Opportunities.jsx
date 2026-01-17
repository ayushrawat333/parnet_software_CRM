import { useState } from "react";
import { useSales } from "../../../context/SalesContext";

const Opportunities = () => {
  const {
    leads,
    opportunities,
    addOpportunity,
    deleteOpportunity
  } = useSales();

  const [form, setForm] = useState({
    leadName: "",
    opportunityName: "",
    amount: "",
    stage: "New"
  });

  /* ===== SAVE ===== */
  const handleSave = () => {
    if (!form.leadName || !form.opportunityName || !form.amount) return;

    addOpportunity(form);

    setForm({
      leadName: "",
      opportunityName: "",
      amount: "",
      stage: "New"
    });
  };

  /* ===== DELETE ===== */
  const handleDelete = (index) => {
    deleteOpportunity(index);
  };

  return (
    <div className="system-page">
      {/* HEADER */}
      <div className="system-header">
        <h2>Opportunities</h2>
      </div>

      <div className="system-content">
        {/* FORM */}
        <div className="box">
          <h3>Add Opportunity</h3>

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
              type="text"
              placeholder="Opportunity Name"
              value={form.opportunityName}
              onChange={(e) =>
                setForm({ ...form, opportunityName: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Expected Amount"
              value={form.amount}
              onChange={(e) =>
                setForm({ ...form, amount: e.target.value })
              }
            />

            <select
              value={form.stage}
              onChange={(e) =>
                setForm({ ...form, stage: e.target.value })
              }
            >
              <option value="New">New</option>
              <option value="In Progress">In Progress</option>
              <option value="Won">Won</option>
              <option value="Lost">Lost</option>
            </select>

            <button className="btn primary" onClick={handleSave}>
              Add Opportunity
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-wrapper">
          <table className="system-table">
            <thead>
              <tr>
                <th>Lead</th>
                <th>Opportunity</th>
                <th>Amount</th>
                <th>Stage</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {opportunities.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    style={{ textAlign: "center", color: "#999" }}
                  >
                    No opportunities available
                  </td>
                </tr>
              ) : (
                opportunities.map((op, index) => (
                  <tr key={index}>
                    <td>{op.leadName}</td>
                    <td>{op.opportunityName}</td>
                    <td>₹{op.amount}</td>
                    <td>
                      <span className="status active">{op.stage}</span>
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

export default Opportunities;
