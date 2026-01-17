const Tickets = () => {
  return (
    <div className="system-page">
      {/* ===== HEADER ===== */}
      <div className="system-header">
        <h2>Support Tickets</h2>
        <p>Manage customer support tickets</p>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="system-content">
        {/* ACTION BAR */}
        <div className="system-actions">
          <button className="btn primary">Add Ticket</button>
        </div>

        {/* TABLE */}
        <div className="table-wrapper">
          <table className="system-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Subject</th>
                <th>Customer</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Created Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {/* STATIC ROW */}
              <tr>
                <td colSpan="7" style={{ textAlign: "center", color: "#999" }}>No data available</td>
                <td>
                  <span className="status danger">High</span>
                </td>
                <td>
                  <span className="status active">Open</span>
                </td>
                <td>16-01-2026</td>
                <td>
                  <button className="btn small">View</button>
                  <button className="btn small danger">Close</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Tickets;
