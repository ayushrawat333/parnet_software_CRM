import { useEffect, useState } from "react";
import { useCustomer } from "../Context/CounterProvider";
import { FaSearch, FaFilter, FaUsers } from "react-icons/fa";
import "../../assets/style/Customer.css"
export default function Customer() {
  const { customers } = useCustomer();

  const [filteredClients, setFilteredClients] = useState(customers);
  const [uniqueDept, setUniqueDept] = useState([]);
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("All");

  useEffect(() => {
    const departments = ["All", ...new Set(customers.map(c => c.assigned))];
    setUniqueDept(departments);
    setFilteredClients(customers);
  }, [customers]);

  useEffect(() => {
    let result = customers;

    if (search) {
      result = result.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (dept !== "All") {
      result = result.filter(c => c.assigned === dept);
    }

    setFilteredClients(result);
  }, [search, dept, customers]);

  return (
    <div className="customer-page">
      <h1 className="page-title">
        <FaUsers /> Customer List
      </h1>

      {/* Filters */}
      <div className="filter-bar">
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search customers name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="select-box">
  <FaFilter className="select-icon" />
  <select value={dept} onChange={(e) => setDept(e.target.value)}>
    {uniqueDept.map((d, index) => (
      <option key={index} value={d}>
        {d}
      </option>
    ))}
  </select>
  <span className="select-arrow">▾</span>
</div>

      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="customer-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Assigned</th>
            </tr>
          </thead>
          <tbody>
            {filteredClients.length > 0 ? (
              filteredClients.map((c, index) => (
                <tr key={index}>
                  <td>{c.name}</td>
                  <td>
                    <span className={`status ${c.status}`}>
                      {c.status}
                    </span>
                  </td>
                  <td>{c.assigned}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="no-data">
                  No customers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
