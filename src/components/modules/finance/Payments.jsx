
const Payments = () => {
  return (
    <div className="system-page">
      {/* ===== HEADER ===== */}
      <div className="system-header">
        <h2>Payments</h2>
        <p>Track and manage payments received</p>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="system-content">
        {/* ACTION BAR */}
        <div className="system-actions">
          <button className="btn primary">Add Payment</button>
        </div>

        {/* TABLE */}
        <div className="table-wrapper">
          <table className="system-table">
            <thead>
              <tr>
                <th>Payment ID</th>
                <th>Invoice No</th>
                <th>Client Name</th>
                <th>Amount</th>
                <th>Payment Date</th>
                <th>Mode</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {/* STATIC ROW */}
              <tr>
                <td colSpan="8" style={{ textAlign: "center", color: "#999" }}>No data available</td>
                <td>
                  <span className="status active">Completed</span>
                </td>
                <td>
                  <button className="btn small">View</button>
                  <button className="btn small danger">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Payments;
