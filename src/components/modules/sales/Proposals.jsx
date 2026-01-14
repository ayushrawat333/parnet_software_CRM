const Proposals = () => {
  return (
    <div className="system-page">
      {/* ===== HEADER ===== */}
      <div className="system-header">
        <h2>Proposals</h2>
        <p>Manage client proposals</p>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="system-content">
        {/* ACTION BAR */}
        <div className="system-actions">
          <button className="btn primary">Add Proposal</button>
        </div>

        {/* TABLE */}
        <div className="table-wrapper">
          <table className="system-table">
            <thead>
              <tr>
                <th>Proposal ID</th>
                <th>Client Name</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {/* STATIC ROW */}
              <tr>
                <td>PR-001</td>
                <td>Narnets Software</td>
                <td>₹1,50,000</td>
                <td>
                  <span className="status active">Sent</span>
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

export default Proposals;
