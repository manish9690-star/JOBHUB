import { createContext,useState,useEffect } from "react";
import { jobsData } from "../assets/assets";
import React from "react";


export const AppContext = createContext();
export const AppContextProvider = (props) => {
  // ⿡ Create Context


// ⿢ Create Provider

  // Search filter state
  const [searchFilter, setSearchFilter] = useState({
    title: "",
    location: "",
  });

  // Search status state
  const [isSearched, setIsSearched] = useState(false);
  const [jobs,setJobs]=useState([]);
  const[showRecruiterLogin,setShowRecruiterLogin]=useState(false);

  const fetchJobs=async()=>{
   
      setJobs(jobsData);
   
  }
  useEffect(()=>{
    fetchJobs();
  },[])

  // Values to pass in context
  const value = {
    searchFilter,
    setSearchFilter,
    isSearched,
    setIsSearched,
    jobs,setJobs,
    showRecruiterLogin,setShowRecruiterLogin,
  };

  return (
    
  
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};