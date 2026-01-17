import { createContext, useContext, useState, useEffect } from "react";

const SalesContext = createContext();

export const SalesProvider = ({ children }) => {
  const [leads, setLeads] = useState(() => {
    return JSON.parse(localStorage.getItem("leads")) || [];
  });

  const [customers, setCustomers] = useState(() => {
    return JSON.parse(localStorage.getItem("customers")) || [];
  });

  const [followUps, setFollowUps] = useState(() => {
     return JSON.parse(localStorage.getItem("followUps")) || [];
   });

   const [opportunities, setOpportunities] = useState(() => {
        return JSON.parse(localStorage.getItem("opportunities")) || [];
    });
    const [proposals, setProposals]=useState(()=>{
        return JSON.parse(localStorage.getItem("proposals"))||[];
    })
  /* ---------- persist data ---------- */
  useEffect(() => {
    localStorage.setItem("leads", JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem("customers", JSON.stringify(customers));
  }, [customers]);

   useEffect(()=>{
        localStorage.setItem("followUps", JSON.stringify(followUps));
  },[followUps]);

    useEffect(()=>{
        localStorage.setItem("opportunities", JSON.stringify(opportunities));
    }, [opportunities]);

    useEffect(()=>{
        localStorage.setItem("proposals", JSON.stringify(proposals));
    }, [proposals])
  /* ---------- lead actions ---------- */
  const addLead = (lead) => setLeads(prev => [...prev, lead]);

  const updateLead = (index, lead) => {
    setLeads(prev => {
      const copy = [...prev];
      copy[index] = lead;
      return copy;
    });
  };

  const deleteLead = (index) => {
    setLeads(prev => prev.filter((_, i) => i !== index));
  };

  /* ---------- customer actions ---------- */
  const addCustomer = (customer) =>
    setCustomers(prev => [...prev, customer]);

  const updateCustomer = (index, customer) => {
    setCustomers(prev => {
      const copy = [...prev];
      copy[index] = customer;
      return copy;
    });
  };

  const deleteCustomer = (index) => {
    setCustomers(prev => prev.filter((_, i) => i !== index));
  };
    //follow up actions can be added here 
    const addFollowUp = (followUp) =>
    setFollowUps(prev => [...prev, followUp]);

    const deleteFollowUp = (index) =>
    setFollowUps(prev => prev.filter((_, i) => i !== index));

    //opportunities actions can be addded here
    const addOpportunity=(opportunity)=>
        setOpportunities(prev=>[...prev, opportunity]);

    const deleteOpportunity=(index)=>
        setOpportunities(prev=>prev.filter((_, i)=>i !== index));

    //proposals actions can be added here
    const addProposal=(proposal)=>
        setProposals(prev=>[...prev, proposal]);
    
    const deleteProposal=(index)=>
        setProposals(prev=>prev.filter((_, i)=> i !== index));
  return (
    <SalesContext.Provider
      value={{
        leads,
        customers,
        addLead,
        updateLead,
        deleteLead,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        followUps,
        addFollowUp,
        deleteFollowUp,
        opportunities,
        addOpportunity,
        deleteOpportunity,
        proposals,
        addProposal,
        deleteProposal
      }}
    >
      {children}
    </SalesContext.Provider>
  );
};

export const useSales = () => useContext(SalesContext);
