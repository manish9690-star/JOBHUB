import React from "react";
import { assets, viewApplicationsPageData } from "../assets/assets";
import "bootstrap/dist/css/bootstrap.min.css";

const ViewApplications = () => {
  return (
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
                {viewApplicationsPageData.map((applicant, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        <img
                          src={applicant.imgSrc}
                          alt="profile"
                          className="rounded-circle me-2"
                          style={{ width: "35px", height: "35px", objectFit: "cover" }}
                        />
                        <span>{applicant.name}</span>
                      </div>
                    </td>
                    <td>{applicant.jobTitle}</td>
                    <td>{applicant.location}</td>
                    <td>
                      <a
                        href={applicant.resumeLink || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-decoration-none"
                      >
                        Resume{" "}
                        <img
                          src={assets.resume_download_icon}
                          alt="download"
                          style={{ width: "16px", marginLeft: "5px" }}
                        />
                      </a>
                    </td>
                    <td>
                      <div className="dropdown">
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
                            <button className="dropdown-item text-success">
                              ✅ Accept
                            </button>
                          </li>
                          <li>
                            <button className="dropdown-item text-danger">
                              ❌ Reject
                            </button>
                          </li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewApplications;