import { Outlet } from "react-router-dom";
import Sidebar from "../common/Sidebar";
import "../../assets/style/AdminLayout.css"
const AdminLayout = () => {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        {/* Header can come here later */}
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
