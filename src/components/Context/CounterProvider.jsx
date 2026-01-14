import { createContext, useContext, useState } from "react";

const CustomerContext = createContext(null);

export const useCustomer = () => {
  return useContext(CustomerContext);
};

export const ContextProvider = ({ children }) => {
  const [customers, setCustomers] = useState([
    { name: "Ayush", status: "new", assigned: "Sales" }
  ]);

  return (
    <CustomerContext.Provider value={{ customers, setCustomers }}>
      {children}
    </CustomerContext.Provider>
  );
};
