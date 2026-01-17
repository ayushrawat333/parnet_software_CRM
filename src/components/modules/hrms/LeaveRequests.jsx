

const LeaveRequests = () => {
  return (
    <div className="system-page">
      {/* ===== HEADER ===== */}
      <div className="system-header">
        <h2>Leave Requests</h2>
        <p>Manage employee leave requests</p>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="system-content">
        {/* ACTION BAR */}
        <div className="system-actions">
          <button className="btn primary">Add Leave Request</button>
        </div>

        {/* TABLE */}
        <div className="table-wrapper">
          <table className="system-table">
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Leave Type</th>
                <th>From Date</th>
                <th>To Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {/* STATIC ROW */}
              <tr>
                <td colSpan="6" style={{ textAlign: "center", color: "#999" }}></td>
                <td>
                  <span className="status warning">Pending</span>
                </td>
                <td>
                  <button className="btn small primary">Approve</button>
                  <button className="btn small danger">Reject</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LeaveRequests;
