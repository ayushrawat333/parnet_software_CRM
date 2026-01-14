import Sidebar from "../common/Sidebar";
import { Outlet } from "react-router-dom";

export default function Employlanding() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
}
