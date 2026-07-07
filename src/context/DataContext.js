import React, { createContext, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [foundItems, setFoundItems] = useState([]);
  const [claims, setClaims] = useState([]);

  const addFoundItem = (item) => {
    setFoundItems(prev => [...prev, { ...item, id: Date.now(), status: 'available' }]);
  };

  const addClaim = (claim) => {
    setClaims(prev => [...prev, { ...claim, id: Date.now(), status: 'pending' }]);
  };

  const updateClaimStatus = (id, status) => {
    setClaims(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    if (status === 'approved') {
      setFoundItems(prev => prev.map(item =>
        item.id === claims.find(c => c.id === id)?.itemId ? { ...item, status: 'claimed' } : item
      ));
    }
  };

  return (
    <DataContext.Provider value={{ foundItems, claims, addFoundItem, addClaim, updateClaimStatus }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
