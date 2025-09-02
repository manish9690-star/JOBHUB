import React from 'react'
import { manageJobsData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import moment from 'moment'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import axios, { Axios } from 'axios'
import { toast } from 'react-toastify'
import { useEffect,useState } from 'react'
import Loading from '../components/Loading'


const ManageJobs = () => {
  const navigate = useNavigate();
  

  const [jobs,setJobs]=useState(false)
  const{backendUrl,companyToken}=useContext(AppContext)  
   
  const fetchCompanyJobs=async()=>{
    try {
      const{data}=await axios.get(backendUrl+'/api/company/list-jobs',
        {headers:{token:companyToken}}
      )
      if(data.success){
        setJobs(data.jobsData.reverse())
        console.log(data.jobsData);
        
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }
const changeJobVisibility=async(id)=>{
  try {
    const{data}=await axios.post(backendUrl+'/api/company/change-visibility',
      {
        id
      },
      {
        headers:{token:companyToken}
      }
    )
    if(data.success){
      toast.success(data.message)
      fetchCompanyJobs()
    }
    else{
      toast.error(data.message)
    }
  } catch (error) {
    toast.error(data.message)
    
  }
}
  useEffect(()=>{
    if(companyToken){
      fetchCompanyJobs()
    }
  },[companyToken])

  return jobs? jobs.length===0 ? (<div>
    <p>No Jobs Available or Posted</p>
  </div>): (
    <div className="p-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th scope="col">#</th>
                <th scope="col">Job Title</th>
                <th scope="col">Date</th>
                <th scope="col">Location</th>
                <th scope="col">Applicants</th>
                <th scope="col">Visible</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{job.title}</td>
                  <td>{moment(job.date).format("ll")}</td>
                  <td>{job.location}</td>
                  <td>{job.applicants}</td>
                  <td>
                    <input  onChange={()=>changeJobVisibility(job._id)} className="form-check-input" type="checkbox" checked={job.visible}/>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="text-end">
            <button 
              className="btn btn-dark mt-3"
              onClick={() => navigate("/dashboard/add-job")}
            >
              Add new job
            </button>
          </div>
        </div>
      </div>
    </div>
  ):<Loading/>
}

export default ManageJobs