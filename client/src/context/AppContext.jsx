import { createContext,useState,useEffect } from "react";
import { jobsData } from "../assets/assets";
import React from "react"
import { toast } from 'react-toastify'
import axios from "axios";
import { useUser } from "@clerk/clerk-react";
import { useAuth } from "@clerk/clerk-react";
export const AppContext = createContext();
export const AppContextProvider = (props) => {


  const backendUrl=import.meta.env.VITE_BACKEND_URL

  const {user}=useUser()
  const {getToken}=useAuth()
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
  const [companyToken,setCompanyToken]=useState(null)
  const[companyData,setCompanyData]=useState(null)

  const [userData,setUserData]=useState(null)
  const[userApplications,setUserApplications]=useState([])

  const fetchJobs=async()=>{
   
   try {
    const {data}=await axios.get(backendUrl+'/api/jobs')
    //console.log(data);
    
    if(data.success){
      setJobs(data.jobs)
      
    }
    else{
      toast.error(data.message)
    }
   } catch (error) {
    toast.error(error.message)
   }
   
  }

const fetchCompanyData =async()=>{
  try {
    const {data}=await axios.get(backendUrl+'/api/company/company',{headers:{token:companyToken}})
if(data.success){
  setCompanyData(data.company)

  
}else{
  toast.error(data.message)
}

  } catch (error) {
    toast.error(error.message)
    
  }
}

//

const fetchUserData=async ()=>{
  try {
    const token =await getToken();

    const {data}=await axios.get(backendUrl+'/api/users/user',
      {headers:{Authorization:`Bearer ${token}`}}
    )
    if(data.success){
      setUserData(data.user)
    }
    else{
      toast.error(data.message)
    }
  } catch (error) {
    toast.error(error.message)
  }
  
}
const fetchUserApplications =async ()=>{
  try {
    const token =await getToken()
    const {data}=await axios.get(backendUrl+'/api/users/applications',
      {headers:{Authorization:`Bearer ${token}`}}
    )

    console.log(data);
    

    if(data.success){
      setUserApplications(data.applications)
    }else{
      toast.error(error.message)
    }
  } catch (error) {
    toast.error(error.message)
  }
}



  useEffect(()=>{
    fetchJobs()
const storedCompanyToken=localStorage.getItem('companyToken')

    if(storedCompanyToken){
      setCompanyToken(storedCompanyToken)
    }
    
  },[])


  useEffect(()=>{
    if(companyToken){
      fetchCompanyData()

    }

  },[companyToken])

  useEffect(()=>{
    if(user){
      fetchUserData()
      fetchUserApplications()
    }
  },[user])

  // Values to pass in context
  const value = {
    searchFilter,
    setSearchFilter,
    isSearched,
    setIsSearched,
    jobs,setJobs,
    showRecruiterLogin,setShowRecruiterLogin,
    companyToken,setCompanyToken,
    companyData,setCompanyData,
    backendUrl,
    userData,setUserData,
    userApplications,setUserApplications,
    fetchUserData,
    fetchUserApplications
  };

  return (
    
  
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};