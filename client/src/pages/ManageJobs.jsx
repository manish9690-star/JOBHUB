import React from 'react'
import { manageJobsData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import moment from 'moment'

const ManageJobs = () => {
  const navigate = useNavigate();

  return (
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
              {manageJobsData.map((job, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{job.title}</td>
                  <td>{moment(job.date).format("ll")}</td>
                  <td>{job.location}</td>
                  <td>{job.applicants}</td>
                  <td>
                    <input className="form-check-input" type="checkbox" />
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
  )
}

export default ManageJobs