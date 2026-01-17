import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "../components/layouts/AdminLayout";
import EmployeeLayout from "../components/layouts/EmployeeLayout";
import CustomerLayout from "../components/layouts/CustomerLayout";
import UserManagement from "../components/modules/system/UserManagement";
import DashboardHome from "../../src/components/modules/dashboard/DashboardHome";
import RoleManagement from "../components/modules/system/RoleManagement";
import PerminssionManagement from "../components/modules/system/PerminssionManagement";
import CompanyMaster from "../components/modules/master/CompanyMaster";
import ProjectTypeMaster from "../components/modules/master/ProjectTypeMaster"
import TechnologyMaster from "../components/modules/master/TechnologyMaster"
import StatusMaster from "../components/modules/master/StatusMaster";
import Leads from "../components/modules/sales/Leads";
import Proposals from "../components/modules/sales/Proposals";
import Customer from "../components/modules/sales/Customers";
import Projects from "../components/modules/projects/Projects";
import Tasks from "../components/modules/tasks/Tasks";
import Employees from "../components/modules/hrms/Employees";
import Attendance from "../components/modules/hrms/Attendance";
import LeaveRequests from "../components/modules/hrms/LeaveRequests";
import Invoices from "../components/modules/finance/Invoices";
import Payments from "../components/modules/finance/Payments";
import Tickets from "../components/modules/support/Tickets";
import Reports from "../components/modules/Reports"
import FollowUps from "../components/modules/sales/FollowUps";
import Opportunities from "../components/modules/sales/Opportunities";
export default function AppRoutes() {
  return (
    <Routes>
      {/*ADMIN ROUTES*/}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" />} />
        <Route path="dashboard" element={<DashboardHome />} />
        <Route path="system/users" element={<UserManagement />} />
        <Route path="system/roles" element={<RoleManagement />} />
        <Route path="system/permissions" element={<PerminssionManagement />} />
        <Route path="master/company" element={<CompanyMaster/>}/>
        <Route path="master/project-type" element={<ProjectTypeMaster/>}/>
        <Route path="master/technology" element={<TechnologyMaster/>}/>
        <Route path="master/status" element={<StatusMaster/>}/>
        <Route path="sales/leads" element={<Leads/>}/>
        <Route path="sales/proposals" element={<Proposals/>}/>
        <Route path="sales/customers" element={<Customer/>}/>
        <Route path="sales/followups" element={<FollowUps/>}/>
        <Route path="projects" element={<Projects/>}/>
        <Route path="tasks" element={<Tasks/>}/>
        <Route path="hrms/employees" element={<Employees/>}/>
        <Route path="hrms/Attendance" element={<Attendance/>}/>
        <Route path="hrms/LeaveRequests" element={<LeaveRequests/>}/>
        <Route path="finance/Invoices" element={<Invoices/>}/>
        <Route path="finance/Payments" element={<Payments/>}/>
        <Route path="support/tickets" element={<Tickets/>}/>
        <Route path="reports" element={<Reports/>}/>
        <Route path="sales/opportunities" element={<Opportunities/>}/>

      </Route>

      {/*EMPLOYEE ROUTES*/}
      <Route path="/employee" element={<EmployeeLayout />}>
        <Route index element={<h2>Employee Dashboard</h2>} />
      </Route>

      {/*CUSTOMER ROUTES*/}
      <Route path="/customer" element={<CustomerLayout />}>
        <Route index element={<h2>Customer Dashboard</h2>} />
      </Route>

      {/*FALLBACK*/}
      <Route path="*" element={<Navigate to="/admin" />} />
    </Routes>
  );
}
