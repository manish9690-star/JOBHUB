import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { assets, JobCategories, JobLocations } from "../assets/assets";
import JobCard from "./JobCard";

const JobListing = () => {
  const { searchFilter, isSearched, jobs } = useContext(AppContext);

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);

  // Category filter handler
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((cat) => cat !== category)
        : [...prev, category]
    );
    setCurrentPage(1);
  };

  // Location filter handler
  const handleLocationChange = (location) => {
    setSelectedLocations((prev) =>
      prev.includes(location)
        ? prev.filter((loc) => loc !== location)
        : [...prev, location]
    );
    setCurrentPage(1);
  };

  // Filtering logic
  useEffect(() => {
    if (!jobs || jobs.length === 0) {
      setFilteredJobs([]);
      return;
    }

    const matchesCategory = (job) =>
      selectedCategories.length === 0 ||
      selectedCategories.includes(job.category);

    const matchesLocation = (job) =>
      selectedLocations.length === 0 ||
      selectedLocations.includes(job.location);

    const matchesTitle = (job) =>
      searchFilter.title.trim() === "" ||
      job.title.toLowerCase().includes(searchFilter.title.toLowerCase());

    const matchesSearchLocation = (job) =>
      searchFilter.location.trim() === "" ||
      job.location.toLowerCase().includes(searchFilter.location.toLowerCase());

    const newFilteredjobs = jobs.filter(
      (job) =>
        matchesCategory(job) &&
        matchesLocation(job) &&
        matchesTitle(job) &&
        matchesSearchLocation(job)
    );

    setFilteredJobs(newFilteredjobs);
  }, [jobs, selectedCategories, selectedLocations, searchFilter]);

  // Pagination data
  const jobsPerPage = 6;
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
  const currentJobs = filteredJobs.slice(
    (currentPage - 1) * jobsPerPage,
    currentPage * jobsPerPage
  );

  return (
    <div className="container mt-5" id="job-list">
      <div className="row">
        {/* Left Sidebar */}
        <div className="col-md-3">
          {/* Current Search */}
          {isSearched &&
            (searchFilter.title.trim() !== "" ||
              searchFilter.location.trim() !== "") && (
              <div className="p-3 shadow-sm bg-white rounded mb-4 position-relative">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1828/1828778.png"
                  alt="clear"
                  width="20"
                  height="20"
                  style={{
                    cursor: "pointer",
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                  }}
                  onClick={() => window.location.reload()} // clear filter
                />

                <h5 className="mb-3">Current Search</h5>
                <p>
                  <strong>Title:</strong> {searchFilter.title || "Any"}
                </p>
                <p>
                  <strong>Location:</strong> {searchFilter.location || "Any"}
                </p>
              </div>
            )}

          {/* Search by Location */}
          <h4 className="fw-semibold fs-5 mb-3">Search by Location</h4>
          <ul className="list-unstyled">
            {JobLocations.map((location, index) => (
              <li className="mb-2" key={index}>
                <input
                  type="checkbox"
                  className="me-2"
                  onChange={() => handleLocationChange(location)}
                  checked={selectedLocations.includes(location)}
                />
                <label>{location}</label>
              </li>
            ))}
          </ul>

          {/* Search by Categories */}
          <h4 className="fw-semibold fs-5 mt-4 mb-3">Search by Categories</h4>
          <ul className="list-unstyled">
            {JobCategories.map((category, index) => (
              <li className="mb-2" key={index}>
                <input
                  type="checkbox"
                  className="me-2"
                  onChange={() => handleCategoryChange(category)}
                  checked={selectedCategories.includes(category)}
                />
                <label>{category}</label>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Section - Jobs */}
        <div className="col-md-9">
          <h3 className="fw-semibold fs-4 mb-3">Latest Jobs</h3>
          <p className="text-muted mb-4">
            Get your desired job from top companies
          </p>

          <div className="row g-4">
            {currentJobs.length > 0 ? (
              currentJobs.map((job, index) => (
                <div className="col-md-6" key={index}>
                  <JobCard job={job} />
                </div>
              ))
            ) : (
              <p>No jobs found.</p>
            )}
          </div>

          {/* Pagination */}
          {filteredJobs.length > 0 && (
            <nav aria-label="Job pagination">
              <ul className="pagination justify-content-center">
                {/* Left Arrow */}
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                  <button
                    className="page-link"
                    onClick={() =>
                      setCurrentPage(Math.max(currentPage - 1, 1))
                    }
                  >
                    <img src={assets.left_arrow_icon} alt="Previous" />
                  </button>
                </li>

                {/* Page Numbers */}
                {Array.from({ length: totalPages }).map((_, index) => (
                  <li
                    key={index}
                    className={`page-item ${
                      currentPage === index + 1 ? "active" : ""
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(index + 1)}
                    >
                      {index + 1}
                    </button>
                  </li>
                ))}

                {/* Right Arrow */}
                <li
                  className={`page-item ${
                    currentPage === totalPages ? "disabled" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() =>
                      setCurrentPage(Math.min(currentPage + 1, totalPages))
                    }
                  >
                    <img src={assets.right_arrow_icon} alt="Next" />
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobListing;