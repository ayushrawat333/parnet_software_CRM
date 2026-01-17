const TechnologyMaster = () => {
  return (
    <div className="system-page">
      {/* ===== HEADER ===== */}
      <div className="system-header">
        <h2>Technology Master</h2>
        <p>Manage technologies used in projects</p>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="system-content">
        {/* ACTION BAR */}
        <div className="system-actions">
          <button className="btn primary">Add Technology</button>
        </div>

        {/* TABLE */}
        <div className="table-wrapper">
          <table className="system-table">
            <thead>
              <tr>
                <th>Technology Name</th>
                <th>Category</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {/* STATIC ROW */}
              <tr>
                <td colSpan="4" style={{ textAlign: "center", color: "#999" }}>No data available</td>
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

export default TechnologyMaster;
