// import { NavLink, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import {
//   FaTachometerAlt,
//   FaUsers,
//   FaUserFriends,
//   FaTasks,
//   FaChartLine,
//   FaProjectDiagram,
//   FaCogs,
//   FaSignOutAlt,
//   FaChevronDown,
//   FaRupeeSign,
//   FaHeadset,FaChartBar
// } from "react-icons/fa";
// import "../../assets/style/Sidebar.css";

// const Sidebar = () => {
//   const navigate = useNavigate();
//   const [openMenu, setOpenMenu] = useState(null);

//   const toggleMenu = (menu) => {
//     setOpenMenu(openMenu === menu ? null : menu);
//   };

//   const logout = () => {
//     localStorage.clear();
//     navigate("/");
//   };

//   const menuConfig = [
//     {
//       title: "Dashboard",
//       icon: <FaTachometerAlt />,
//       path: "/admin/dashboard"
//     },
//     {
//       title: "System Management",
//       icon: <FaCogs />,
//       children: [
//         { title: "Users", path: "/admin/system/users" },
//         { title: "Roles", path: "/admin/system/roles" },
//         { title: "Permissions", path: "/admin/system/permissions" },
    
//       ]
//     },
//     {
//       title: "Master Management",
//       icon: <FaUsers />,
//       children: [
//         { title: "Company Master", path: "/admin/master/company" },
//         { title: "Project Type", path: "/admin/master/project-type" },
//         { title: "Technology", path: "/admin/master/technology" },
//         { title: "Status Master", path: "/admin/master/status" }
//       ]
//     },
//     {
//       title: "Sales",
//       icon: <FaChartLine />,
//       children: [
//         { title: "Leads", path: "/admin/sales/leads" },
//         { title: "Proposals", path: "/admin/sales/proposals" },
//         { title: "Customers", path: "/admin/sales/customers" },
//         { title: "Follow Ups", path: "/admin/sales/followups" },
//         { title: "Opportunities", path: "/admin/sales/opportunities"  }
//       ]
//     },
//     {
//       title: "Projects",
//       icon: <FaProjectDiagram />,
//       children: [
//         { title: "All Projects", path: "/admin/projects" },
//         { title: "Ongoing", path: "/admin/projects/ongoing" },
//         { title: "Completed", path: "/admin/projects/completed" }
//       ]
//     },
//     {
//       title: "Tasks",
//       icon: <FaTasks />,
//       path: "/admin/tasks"
//     },
//     {
//       title: "HRMS",
//       icon: <FaUserFriends />,
//       children: [
//         { title: "Employees", path: "/admin/hrms/employees" },
//         { title: "Attendance", path: "/admin/hrms/attendance" },
//         { title: "Leave Requests", path: "/admin/hrms/leaverequests" }
//       ]
//     },
//     {
//       title: "Finance",
//       icon: <FaRupeeSign />,
//       children: [
//         { title: "Invoices", path: "/admin/finance/invoices" },
//         { title: "Payments", path: "/admin/finance/payments" }
//       ]
//     } ,
//     {
//       title:"Support",
//       icon:<FaHeadset/>,
//       children:[
//         {title:"Tickets", path:"/admin/support/tickets"},
//       ]
//     },
//     {
//       title: "Reports",
//       icon: <FaChartBar />,
//       path: "/admin/reports"
//     } 
//   ];

//   return (
//     <aside className="sidebar">
//       <h2 className="logo">CRM</h2>

//       <nav className="nav-links">
//         {menuConfig.map((menu, index) => (
//           <div key={index}>
    
//             {!menu.children && (
//               <NavLink to={menu.path} className="link">
//                 {menu.icon}
//                 <span>{menu.title}</span>
//               </NavLink>
//             )}

          
//             {menu.children && (
//               <>
//                 <div className="link" onClick={() => toggleMenu(menu.title)}>
//                   {menu.icon}
//                   <span>{menu.title}</span>
//                   <FaChevronDown
//                     className={`arrow ${
//                       openMenu === menu.title ? "rotate" : ""
//                     }`}
//                   />
//                 </div>

//                 {openMenu === menu.title && (
//                   <div className="sub-menu">
//                     {menu.children.map((sub, i) => (
//                       <NavLink key={i} to={sub.path} className="sub-link">
//                         {sub.title}
//                       </NavLink>
//                     ))}
//                   </div>
//                 )}
//               </>
//             )}
//           </div>
//         ))}

       
//         <div className="link logout" onClick={logout}>
//           <FaSignOutAlt />
//           <span>Logout</span>
//         </div>
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FaTachometerAlt,
  FaUsers,
  FaTasks,
  FaChartLine,
  FaCogs,
  FaChevronDown,
  FaSignOutAlt,
  FaHeadset,
  FaRupeeSign,
  FaChartBar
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

  const menu = [
    { title: "Dashboard", icon: <FaTachometerAlt />, path: "/admin/dashboard" },
    {
      title: "System",
      icon: <FaCogs />,
      children: [
        { title: "Users", path: "/admin/system/users" },
        { title: "Roles", path: "/admin/system/roles" }
      ]
    },
    {
      title: "Sales",
      icon: <FaChartLine />,
      children: [
        { title: "Leads", path: "/admin/sales/leads" },
        { title: "Customers", path: "/admin/sales/customers" }
      ]
    },
    { title: "Tasks", icon: <FaTasks />, path: "/admin/tasks" },
    {
      title: "Finance",
      icon: <FaRupeeSign />,
      children: [{ title: "Invoices", path: "/admin/finance/invoices" }]
    },
    {
      title: "Support",
      icon: <FaHeadset />,
      children: [{ title: "Tickets", path: "/admin/support/tickets" }]
    },
    { title: "Reports", icon: <FaChartBar />, path: "/admin/reports" }
  ];

  return (
    <aside className="sidebar">
      <h2 className="logo">ParNets CRM</h2>

      <nav className="nav">
        {menu.map((item, i) => (
          <div key={i}>
            {!item.children && (
              <NavLink to={item.path} className="link">
                {item.icon}
                <span>{item.title}</span>
              </NavLink>
            )}

            {item.children && (
              <>
                <div
                  className={`link ${openMenu === item.title ? "active" : ""}`}
                  onClick={() => toggleMenu(item.title)}
                >
                  {item.icon}
                  <span>{item.title}</span>
                  <FaChevronDown
                    className={`arrow ${
                      openMenu === item.title ? "rotate" : ""
                    }`}
                  />
                </div>

                <div
                  className={`submenu ${
                    openMenu === item.title ? "open" : ""
                  }`}
                >
                  {item.children.map((sub, j) => (
                    <NavLink key={j} to={sub.path} className="sub-link">
                      {sub.title}
                    </NavLink>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}

        <div className="link logout" onClick={logout}>
          <FaSignOutAlt />
          <span>Logout</span>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;

