import { useState } from "react";
import { useSales } from "../../../context/SalesContext";

const Proposals = () => {
  const {
    opportunities,
    proposals,
    addProposal,
    deleteProposal
  } = useSales();

  const [form, setForm] = useState({
    opportunityName: "",
    clientName: "",
    amount: "",
    status: "Draft"
  });

  /* ===== SAVE ===== */
  const handleSave = () => {
    if (!form.opportunityName || !form.clientName || !form.amount) return;

    addProposal(form);

    setForm({
      opportunityName: "",
      clientName: "",
      amount: "",
      status: "Draft"
    });
  };

  /* ===== DELETE ===== */
  const handleDelete = (index) => {
    deleteProposal(index);
  };

  return (
    <div className="system-page">
      {/* HEADER */}
      <div className="system-header">
        <h2>Proposals</h2>
      </div>

      <div className="system-content">
        {/* FORM */}
        <div className="box">
          <h3>Create Proposal</h3>

          <div className="modal-body">
            <select
              value={form.opportunityName}
              onChange={(e) =>
                setForm({ ...form, opportunityName: e.target.value })
              }
            >
              <option value="">Select Opportunity</option>
              {opportunities.map((op, index) => (
                <option key={index} value={op.opportunityName}>
                  {op.opportunityName}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Client Name"
              value={form.clientName}
              onChange={(e) =>
                setForm({ ...form, clientName: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Proposal Amount"
              value={form.amount}
              onChange={(e) =>
                setForm({ ...form, amount: e.target.value })
              }
            />

            <select
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value })
              }
            >
              <option value="Draft">Draft</option>
              <option value="Sent">Sent</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>

            <button className="btn primary" onClick={handleSave}>
              Add Proposal
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-wrapper">
          <table className="system-table">
            <thead>
              <tr>
                <th>Opportunity</th>
                <th>Client</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {proposals.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", color: "#999" }}>
                    No proposals available
                  </td>
                </tr>
              ) : (
                proposals.map((proposal, index) => (
                  <tr key={index}>
                    <td>{proposal.opportunityName}</td>
                    <td>{proposal.clientName}</td>
                    <td>₹{proposal.amount}</td>
                    <td>
                      <span className="status active">
                        {proposal.status}
                      </span>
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

export default Proposals;
