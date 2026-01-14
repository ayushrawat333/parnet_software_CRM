import {
  FaUsers,
  FaProjectDiagram,
  FaUserTie,
  FaRupeeSign,
} from "react-icons/fa";
import "../../../assets/style/DashboardHome.css"
const DashboardHome = () => {
  return (
    <div className="dashboard">
      {/* ===== HEADER ===== */}
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <p>Welcome back, Admin</p>
      </div>

      {/* ===== STATS ===== */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="card-header">
            <h4>Total Leads</h4>
            <FaUsers className="card-icon" />
          </div>
          <p>120</p>
        </div>

        <div className="stat-card purple">
          <div className="card-header">
            <h4>Active Projects</h4>
            <FaProjectDiagram className="card-icon" />
          </div>
          <p>18</p>
        </div>

        <div className="stat-card orange">
          <div className="card-header">
            <h4>Employees</h4>
            <FaUserTie className="card-icon" />
          </div>
          <p>25</p>
        </div>

        <div className="stat-card green">
          <div className="card-header">
            <h4>Monthly Revenue</h4>
            <FaRupeeSign className="card-icon" />
          </div>
          <p>₹4,50,000</p>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="dashboard-content">
        <div className="box">
          <h3>Recent Leads</h3>
          <div className="box-body">No data available</div>
        </div>

        <div className="box">
          <h3>Project Status</h3>
          <div className="box-body">No data available</div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
