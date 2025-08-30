// src/components/JobCard.jsx
import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const JobCard = ({ job }) => {

const navigate=useNavigate();


  return (
    <div className="card shadow-sm mb-4 border-0">
      <div className="card-body">
        {/* Company Icon */}
        <div className="d-flex align-items-center mb-3">
          <img
            src={assets.company_icon}
            alt="company"
            width="40"
            height="40"
            className="me-2"
          />
          <h5 className="card-title mb-0">{job?.title || "Job Title"}</h5>
        </div>

       {/* Location & Level */}
<p className="card-subtitle mb-2 text-muted d-flex align-items-center gap-3">
  <span>
    <i className="bi bi-geo-alt"></i> {job?.location || "N/A"}
  </span>
  <span>
    <i className="bi bi-bar-chart"></i> {job?.level || "N/A"}
  </span>
</p>
        {/* Job Description */}
        <p
          className="card-text"
          dangerouslySetInnerHTML={{
            __html: job?.description
              ? job.description.slice(0, 100) + "..."
              : "No description available",
          }}
        />

        {/* Action Buttons */}
        <div className="d-flex gap-2">
          <button onClick={()=>{navigate(`/apply-job/${job._id}`);scrollTo(0,0)}} className="btn btn-primary btn-sm">Apply Now</button>
          <button  onClick={()=>{navigate(`/apply-job/${job._id}`);scrollTo(0,0)}} className="btn btn-outline-secondary btn-sm">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
