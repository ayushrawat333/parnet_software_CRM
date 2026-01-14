import { Outlet } from "react-router-dom";
import Sidebar from "../common/Sidebar";

const AdminLanding = () => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLanding;
