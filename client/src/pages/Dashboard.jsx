import React from "react";
import { assets } from "../assets/assets";
import { Outlet, useNavigate, NavLink } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="d-flex flex-column vh-100">
      {/* Top Navbar */}
      <nav className="navbar navbar-light bg-white border-bottom px-4">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center">
            <img onClick={e=>navigate("/")}  src={assets.logo} alt="Logo" style={{ height: "35px" }} />
        
          </div>
          <div>
            <span className="fw-semibold">Welcome, GreatStack</span>
            <div className="dropdown d-inline ms-3">
              <img
                src={assets.company_icon}
                alt="Company"
                className="rounded-circle border"
                style={{ height: "35px", cursor: "pointer" }}
                data-bs-toggle="dropdown"
              />
              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => navigate("/")}
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Section */}
      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <div className="bg-light border-end p-3" style={{ width: "240px" }}>
          <ul className="nav flex-column gap-2">
            <li className="nav-item">
              <NavLink
                to="/dashboard/add-job"
                className={({ isActive }) =>
                  "nav-link d-flex align-items-center gap-2 px-3 py-2 rounded " +
                  (isActive ? "active fw-semibold text-white bg-primary" : "text-dark hover-link")
                }
              >
                <img src={assets.add_icon} alt="" style={{ height: "20px" }} />
                <span>Add Job</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/dashboard/manage-job"
                className={({ isActive }) =>
                  "nav-link d-flex align-items-center gap-2 px-3 py-2 rounded " +
                  (isActive ? "active fw-semibold text-white bg-primary" : "text-dark hover-link")
                }
              >
                <img src={assets.home_icon} alt="" style={{ height: "20px" }} />
                <span>Manage Jobs</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/dashboard/view-applications"
                className={({ isActive }) =>
                  "nav-link d-flex align-items-center gap-2 px-3 py-2 rounded " +
                  (isActive ? "active fw-semibold text-white bg-primary" : "text-dark hover-link")
                }
              >
                <img
                  src={assets.person_tick_icon}
                  alt=""
                  style={{ height: "20px" }}
                />
                <span>View Applications</span>
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Content */}
        <div className="flex-grow-1 p-4 bg-light">
          <div className="card shadow-sm rounded-3 p-4">
            <Outlet />
          </div>
        </div>
      </div>

      {/* Custom Hover Style */}
      <style>
        {`
          .hover-link:hover {
            background-color: #f0f4ff;
            color: #0d6efd !important;
            font-weight: 500;
          }
        `}
      </style>
    </div>
  );
};

export default Dashboard;