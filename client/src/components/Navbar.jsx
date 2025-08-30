import React from "react";
import { Link } from "react-router-dom";
import { useClerk,UserButton,useUser } from "@clerk/clerk-react"; 
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
const{openSignIn}=useClerk();
const {user}= useUser();
const navigate = useNavigate();
const {setShowRecruiterLogin}=useContext(AppContext);
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container-fluid">
        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img onClick={()=>navigate("/")} src={assets.logo} alt="Logo" height="30" className="me-2" />
         
        </Link>

        {/* Collapse button (mobile view) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Right side */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          {user ? (
            <ul className="navbar-nav align-items-center">
              <li className="nav-item">
                <Link to="/applications" className="nav-link">
                  Applied Jobs
                </Link>
              </li>
              <li className="nav-item me-2">
                <span className="nav-link">
                  Hi, {user.firstName} {user.lastName}
                </span>
              </li>
              <li className="nav-item">
                <UserButton />
              </li>
            </ul>
          ) : (
            <div className="d-flex gap-2">
              <button onClick={e=>setShowRecruiterLogin(true)} className="btn btn-outline-secondary btn-sm">
                Recruiter Login
              </button>
              <button
                onClick={(e) => openSignIn()}
                className="btn btn-primary btn-sm"
              >
                Login
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;