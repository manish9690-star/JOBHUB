import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { assets, jobsApplied } from '../assets/assets'
import moment from 'moment'
import Footer from '../components/Footer'

const Applications = () => {
  const [isEdit, setIsEdit] = useState(false)
  const [resume, setResume] = useState(null)

  return (
    <>
      <Navbar />
      <div className="container mt-4">

        {/* Resume Section - Top */}
        <h5 className="fw-bold mb-3">Your Resume</h5>
        <div className="card shadow-sm mb-4" style={{ maxWidth: "400px" }}>
          <div className="card-body">
            {
              isEdit ? (
                <div className="d-flex flex-column gap-3">
                  <label
                    htmlFor="resumeUpload"
                    className="btn btn-outline-primary d-flex align-items-center gap-2"
                  >
                    <img src={assets.profile_upload_icon} alt="upload" width="20" />
                    <span>{resume ? resume.name : "Select Resume (PDF)"}</span>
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
                    onClick={() => setIsEdit(false)}
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div className="d-flex justify-content-between align-items-center">
                  {
                    resume ?
                      <a href="#" className="fw-semibold text-decoration-none">{resume.name}</a>
                      :
                      <span className="text-muted">No Resume Uploaded</span>
                  }
                  <button
                    className="btn btn-primary ms-3"
                    onClick={() => setIsEdit(true)}
                  >
                    {resume ? "Edit" : "Upload"}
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
              {jobsApplied.map((job, index) => (
                <tr key={index}>
                  <td className="d-flex align-items-center gap-2">
                    <img src={job.logo} alt={job.company} width="24" height="24" />
                    {job.company}
                  </td>
                  <td>{job.title}</td>
                  <td>{job.location}</td>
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