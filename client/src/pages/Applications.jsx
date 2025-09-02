import React, { useContext, useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { assets, jobsApplied } from '../assets/assets'
import moment from 'moment'
import Footer from '../components/Footer'
import { AppContext } from '../context/AppContext'
import { useUser } from '@clerk/clerk-react'
import { useAuth } from '@clerk/clerk-react'
import { toast } from 'react-toastify'
import axios from 'axios'


const Applications = () => {

  const {user} =useUser()
  const {getToken}=useAuth()
  const [isEdit, setIsEdit] = useState(false)
  const [resume, setResume] = useState(null)

  const{backendUrl,userData,userApplications,fetchUserData,fetchUserApplications}=useContext(AppContext)

  const updateResume=async()=>{
    try {
      const formData=new FormData()
        formData.append('resume',resume)

        const token =await getToken()

      const {data}=await axios.post(backendUrl+'/api/users/update-resume',
        formData,
        {headers:{Authorization:`Bearer ${token}`}}
      )
      if(data.success){
        toast.success(data.message)
        await fetchUserData()
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
      
    }
    setIsEdit(false)
    setResume(null)
  }

  useEffect(()=>{
    if(user){
      fetchUserApplications()
    }
  },[user])

  return (
    <>
      <Navbar />
      <div className="container mt-4">

        {/* Resume Section - Top */}
        <h5 className="fw-bold mb-3">Your Resume</h5>
        <div className="card shadow-sm mb-4" style={{ maxWidth: "400px" }}>
          <div className="card-body">
            {
              isEdit || userData&&userData.resume==="" ? (
                <div className="d-flex flex-column gap-3">
                  <label
                    htmlFor="resumeUpload"
                    className="btn btn-outline-primary d-flex align-items-center gap-2"
                  >
                    <img src={assets.profile_upload_icon} alt="upload" width="20" />
                    <span>{resume ? resume.name:"select resume"}</span>
                  </label>

                  <input
                    id="resumeUpload"
                    onChange={e => setResume(e.target.files[0])}
                    accept="application/pdf"
                    type="file"
                    hidden
                  />

                  <button
                    className="btn btn-success"
                    onClick={updateResume}
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div className="d-flex justify-content-between align-items-center">
                  
                  {userData?.resume ? (
                    <a
                      href={userData.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-info text-white"
                    >
                      View Resume
                    </a>
                  ) : (
                    <span className="text-muted"> Resume </span>
                  )}
                  
                  <button
                    className="btn btn-primary ms-3"
                    onClick={() => setIsEdit(true)}
                  >
                    {userData?.resume? "Edit":"Upload"}
                  </button>
                </div>
              )
            }
          </div>
          
        </div>

        {/* Jobs Applied Section - Below */}
        <h5 className="fw-bold mb-3">Jobs Applied</h5>
        <div className="table-responsive">
          <table className="table align-middle table-bordered shadow-sm">
            <thead className="table-light">
              <tr>
                <th>Company</th>
                <th>Job Title</th>
                <th>Location</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {userApplications.map((job, index) => (
                <tr key={index}>
                  <td className="d-flex align-items-center gap-2">
                    <img src={job.companyId.image} alt={job.company} width="24" height="24" />
                    {job.companyId.name}
                  </td>
                  <td>{job.jobId.title}</td>
                  <td>{job.jobId.location}</td>
                  <td>{moment(job.date).format("ll")}</td>
                  <td>
                    {job.status === "Pending" && (
                      <span className="badge bg-secondary">{job.status}</span>
                    )}
                    {job.status === "Rejected" && (
                      <span className="badge bg-danger">{job.status}</span>
                    )}
                    {job.status === "Accepted" && (
                      <span className="badge bg-success">{job.status}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
      <Footer/>
    </>
  )
}

export default Applications