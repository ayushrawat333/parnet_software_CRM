

const Employees = () => {
  return (
    <div className="system-page">
      {/* ===== HEADER ===== */}
      <div className="system-header">
        <h2>Employees</h2>
        <p>Manage employee details</p>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="system-content">
        {/* ACTION BAR */}
        <div className="system-actions">
          <button className="btn primary">Add Employee</button>
        </div>

        {/* TABLE */}
        <div className="table-wrapper">
          <table className="system-table">
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {/* STATIC ROW */}
              <tr>
                <td colSpan="6" style={{ textAlign: "center", color: "#999" }}>No data available</td>
                <td>
                  <span className="status active">Active</span>
                </td>
                <td>
                  <button className="btn small">Edit</button>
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

export default Employees;
