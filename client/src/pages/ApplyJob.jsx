import React, { useState, useEffect, useContext } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import Loading from '../components/Loading'
import { assets } from '../assets/assets'
import Navbar from '../components/Navbar'
import moment from 'moment'
import Footer from '../components/Footer'
import JobCard from '../components/JobCard'

const ApplyJob = () => {
  const { id } = useParams();
  const [JobData, setJobsData] = useState(null);
  const { jobs } = useContext(AppContext);

  const fetchJob = async () => {
    const data = jobs.filter(job => job._id === id);
    if (data.length !== 0) setJobsData(data[0]);
  };

  useEffect(() => {
    if (jobs.length !== 0) fetchJob();
  }, [id, jobs]);

  return JobData ? (
    <>
      <Navbar />
      <div 
        className="container-fluid py-5"
        style={{ 
          background: "linear-gradient(120deg,#fdfbfb,#ebedee,#f3e7e9,#e3eeff)", 
          minHeight: "100vh" 
        }}
      >
        <div className="container">
          <div className="row g-4">
            
            {/* Left Side - Job Details */}
            <div className="col-lg-8">
              <div 
                className="card border-0 shadow-lg p-4 rounded-4 mb-4"
                style={{ 
                  background: "rgba(255,255,255,0.85)", 
                  backdropFilter: "blur(12px)"
                }}
              >
                <div className="d-flex justify-content-between align-items-center flex-wrap">
                  
                  {/* Company + Job Info */}
                  <div className="d-flex align-items-center mb-3 mb-md-0">
                    <img 
                      src={assets.company_icon} 
                      alt="company logo"
                      className="me-3 rounded-circle shadow-sm border"
                      style={{ width: "70px", height: "70px", objectFit: "cover" }} 
                    />
                    <div>
                      <h3 className="fw-bold mb-2 text-dark">{JobData.title}</h3>
                      <div className="d-flex flex-wrap gap-3 text-muted small">
                        <span className="d-flex align-items-center">
                          <img src={assets.suitcase_icon} alt="" className="me-1" style={{ width: "16px" }} />
                          {JobData.companyId.name}
                        </span>
                        <span className="d-flex align-items-center">
                          <img src={assets.location_icon} alt="" className="me-1" style={{ width: "16px" }} />
                          {JobData.location}
                        </span>
                        <span className="d-flex align-items-center">
                          <img src={assets.person_icon} alt="" className="me-1" style={{ width: "16px" }} />
                          {JobData.level}
                        </span>
                        <span className="d-flex align-items-center">
                          <img src={assets.money_icon} alt="" className="me-1" style={{ width: "16px" }} />
                          CTC: {JobData.salary}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Apply Button */}
                  <div className="text-end">
                    <button 
                      className="btn px-4 py-2 fw-semibold text-white rounded-3 shadow-sm"
                      style={{ 
                        background: "linear-gradient(90deg,#667eea,#764ba2)", 
                        border: "none" 
                      }}
                    >
                      Apply Now
                    </button>
                    <p className="text-muted small mt-2">
                      Posted {moment(JobData.date).fromNow()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Job Description */}
              <div className="card border-0 shadow-sm p-4 rounded-4 mb-4" style={{background:"rgba(255,255,255,0.9)"}}>
                <h5 className="fw-bold text-dark border-bottom pb-2">Job Description</h5>
                <div className="text-muted lh-lg" dangerouslySetInnerHTML={{__html: JobData.description}}></div>
              </div>

              {/* Responsibilities */}
              
               
                <div className="text-muted lh-lg" dangerouslySetInnerHTML={{__html: JobData.responsibilities}}></div>
              

              {/* Skills */}
              
                
                <div className="text-muted lh-lg" dangerouslySetInnerHTML={{__html: JobData.skills}}></div>
                <div className="mt-3">
                  <button 
                    className="btn px-4 py-2 fw-semibold text-white rounded-3 shadow"
                    style={{ background: "linear-gradient(90deg,#43cea2,#185a9d)" }}
                  >
                    Apply Now
                  </button>
                
              </div>
            </div>

            {/* Right Side - More Jobs */}
            <div className="col-lg-4">
              <div 
                className="card border-0 shadow-lg rounded-4 p-4"
                style={{ background: "rgba(255,255,255,0.8)", backdropFilter:"blur(10px)" }}
              >
                <h5 className="fw-bold text-dark border-bottom pb-2 mb-3">More jobs from {JobData.companyId.name}</h5>
                {jobs
                  .filter(job => job._id !== JobData._id && job.companyId._id === JobData.companyId._id)
                  .slice(0, 4)
                  .map((job, index) => (
                    <div key={index} className="mb-3">
                      <JobCard job={job} />
                    </div>
                  ))
                }
              </div>
            </div>

          </div>
        </div>
      </div>
      <Footer />
    </>
  ) : (
    <Loading />
  );
};

export default ApplyJob;