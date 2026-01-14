import { Routes, Route, Navigate } from "react-router-dom";
// import Login from "./components/pages/Auth/Login.jsx"
// import Sidebar from "./components/common/Sidebar.jsx";
// import ProtectedRoute from "./components/pages/Auth/ProtectedRoute.jsx";
// import Dashboard from "./components/common/Dashboard.jsx";
// import AdminLanding from "./components/Admin/AdminLanding.jsx";
// import Employlanding from "./components/Employe/EmployLanding.jsx";
// import Customer from "./components/Admin/Customer.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";

const App = () => {
  return (
    // <Routes>
    //   <Route path="/" element={<Login />} />

    //   <Route path="/admin" element={<ProtectedRoute allowedRoles={["OWNER", "ADMIN"]}><AdminLanding/></ProtectedRoute>}>
    //             <Route index element={<Dashboard/>}/>
    //             <Route path="customers" element={<Customer/>}/>
    //             <Route path="sidebar" element={<Sidebar/>}/>
    //   </Route>


    //   <Route path="/employee" element={<ProtectedRoute allowedRoles={["EMPLOYEE"]}><Employlanding/></ProtectedRoute>}>
    //         <Route index element={<Dashboard/>}/>
    //   </Route>
    // </Routes>
    <AppRoutes/>
  );
};

export default App;
