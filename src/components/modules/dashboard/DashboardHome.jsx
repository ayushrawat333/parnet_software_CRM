import {
  FaUsers,
  FaProjectDiagram,
  FaUserTie,
  FaRupeeSign,
} from "react-icons/fa";
import { useSales } from "../../../context/SalesContext.jsx";
import "../../../assets/style/DashboardHome.css";

const DashboardHome = () => {
  const { leads, customers } = useSales();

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
          <p>{leads.length}</p>
        </div>

        <div className="stat-card purple">
          <div className="card-header">
            <h4>Total Customers</h4>
            <FaProjectDiagram className="card-icon" />
          </div>
          <p>{customers.length}</p>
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
          <div className="box-body">
            {leads.length === 0 ? (
              "No data available"
            ) : (
              <ul>
                {leads.slice(0, 5).map((lead, index) => (
                  <li key={index}>
                    {lead.name} — {lead.status}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="box">
          <h3>Recent Customers</h3>
          <div className="box-body">
            {customers.length === 0 ? (
              "No data available"
            ) : (
              <ul>
                {customers.slice(0, 5).map((customer, index) => (
                  <li key={index}>
                    {customer.name} — {customer.company}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
 