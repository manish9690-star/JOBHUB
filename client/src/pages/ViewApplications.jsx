import React from "react";
import { assets, viewApplicationsPageData } from "../assets/assets";
import "bootstrap/dist/css/bootstrap.min.css";
import { AppContext } from "../context/AppContext";
import { useEffect } from "react";
import Loading from "../components/Loading";
import { useContext } from "react";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
const ViewApplications = () => {

  const {backendUrl,companyToken}=useContext(AppContext)

  const [applicants,setApplicants]=useState(false)

const fetchCompanyJobApplications=async()=>{
  try {
    const {data}=await axios.get(backendUrl+'/api/company/applicants',
      {headers:{token:companyToken}}
    )

    if(data.success){
      setApplicants(data.applications.reverse())
    }else{
      toast.error(data.message)
    }
  } catch (error) {
    toast.error(error.message)
  }
}


const changeJobApplicationStatus=async(id,status)=>{
  try {
    const{data}=await axios.post(backendUrl+'/api/company/change-status',
      {id,status},
      {headers:{token:companyToken}}
    )
    if(data.success){
      fetchCompanyJobApplications()
    }else{
      toast.error(data.message)
    }
  } catch (error) {
    toast.error(error.message)
  }
}
useEffect(()=>{
if(companyToken){
  fetchCompanyJobApplications()
}
},[companyToken])


  return applicants?applicants.length===0?(<div>
    <p>No Appliaction Avalaible</p>
  </div>):(
    <div className="p-3">
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="mb-3 fw-bold">Applications</h5>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">User name</th>
                  <th scope="col">Job Title</th>
                  <th scope="col">Location</th>
                  <th scope="col">Resume</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {applicants.filter(item=>item.jobId&&item.userId).map((applicant, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        <img
                          src={applicant.userId.image}
                          alt="profile"
                          className="rounded-circle me-2"
                          style={{ width: "35px", height: "35px", objectFit: "cover" }}
                        />
                        <span>{applicant.userId.name}</span>
                      </div>
                    </td>
                    <td>{applicant.jobId.title}</td>
                    <td>{applicant.jobId.location}</td>
                    <td>
                      <a
                        href={applicant.userId.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-decoration-none"
                      >
                        Resume
                        <img
                          src={assets.resume_download_icon}
                          alt="download"
                          style={{ width: "16px", marginLeft: "5px" }}
                        />
                      </a>
                    </td>
                    <td>
                      {applicant.status==="Pending"
                      ? <div className="dropdown">
                        <button
                          className="btn btn-light btn-sm border dropdown-toggle"
                          type="button"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          •••
                        </button>
                        <ul className="dropdown-menu">
                          <li>
                            <button onClick={()=>changeJobApplicationStatus(applicant._id,'Accepted')} className="dropdown-item text-success">
                              ✅ Accept
                            </button>
                          </li>
                          <li>
                            <button onClick={()=>changeJobApplicationStatus(applicant._id,'Rejected')}  className="dropdown-item text-danger">
                              ❌ Reject
                            </button>
                          </li>
                        </ul>
                      </div>:<div>{applicant.status}</div>
                      }
                     
                     
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  ) : <Loading />
}

export default ViewApplications;