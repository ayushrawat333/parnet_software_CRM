import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FaTachometerAlt,
  FaUsers,
  FaUserFriends,
  FaTasks,
  FaChartLine,
  FaProjectDiagram,
  FaCogs,
  FaSignOutAlt,
  FaChevronDown
} from "react-icons/fa";
import "../../assets/style/Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  /* ================= MENU CONFIG ================= */
  const menuConfig = [
    {
      title: "Dashboard",
      icon: <FaTachometerAlt />,
      path: "/admin/dashboard"
    },
    {
      title: "System Management",
      icon: <FaCogs />,
      children: [
        { title: "Users", path: "/admin/system/users" },
        { title: "Roles", path: "/admin/system/roles" },
        { title: "Permissions", path: "/admin/system/permissions" },
        // { title: "Users", path: "/admin/system/users" }
      ]
    },
    {
      title: "Master Management",
      icon: <FaUsers />,
      children: [
        { title: "Company Master", path: "/admin/master/company" },
        { title: "Project Type", path: "/admin/master/project-type" },
        { title: "Technology", path: "/admin/master/technology" },
        { title: "Status Master", path: "/admin/master/status" }
      ]
    },
    {
      title: "Sales",
      icon: <FaChartLine />,
      children: [
        { title: "Leads", path: "/admin/sales/leads" },
        { title: "Proposals", path: "/admin/sales/proposals" },
        { title: "Customers", path: "/admin/sales/customers" }
      ]
    },
    {
      title: "Projects",
      icon: <FaProjectDiagram />,
      children: [
        { title: "All Projects", path: "/admin/projects" },
        { title: "Ongoing", path: "/admin/projects/ongoing" },
        { title: "Completed", path: "/admin/projects/completed" }
      ]
    },
    {
      title: "Tasks",
      icon: <FaTasks />,
      path: "/admin/tasks"
    }
  ];

  return (
    <aside className="sidebar">
      <h2 className="logo">CRM</h2>

      <nav className="nav-links">
        {menuConfig.map((menu, index) => (
          <div key={index}>
            {/* SIMPLE LINK */}
            {!menu.children && (
              <NavLink to={menu.path} className="link">
                {menu.icon}
                <span>{menu.title}</span>
              </NavLink>
            )}

            {/* COLLAPSIBLE MENU */}
            {menu.children && (
              <>
                <div className="link" onClick={() => toggleMenu(menu.title)}>
                  {menu.icon}
                  <span>{menu.title}</span>
                  <FaChevronDown
                    className={`arrow ${
                      openMenu === menu.title ? "rotate" : ""
                    }`}
                  />
                </div>

                {openMenu === menu.title && (
                  <div className="sub-menu">
                    {menu.children.map((sub, i) => (
                      <NavLink key={i} to={sub.path} className="sub-link">
                        {sub.title}
                      </NavLink>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}

        {/* LOGOUT */}
        <div className="link logout" onClick={logout}>
          <FaSignOutAlt />
          <span>Logout</span>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
