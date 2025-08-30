
import React, { useContext,useRef } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Hero = () => {

const {setSearchFilter,setIsSearched}=useContext(AppContext)
const titleRef =useRef(null);
const locationRef =useRef(null);

const onSearch=()=>{
  setSearchFilter({
    title:titleRef.current.value,
    location:locationRef.current.value,
  })
setIsSearched(true);
console.log({title:titleRef.current.value,
location:locationRef.current.value,
})
}
  return (
    <>
      {/* Hero Section */}
      <section
        className="text-white text-center py-5"
        style={{ background: "linear-gradient(to right, #6dd5ed, #2193b0)" }}
      >
        <div className="container">
          <h2 className="fw-bold mb-3">Over 10,000+ jobs to apply</h2>
          <p className="mb-4">
            Your Next Big Career Move Starts Right Here – Explore the Best Job
            Opportunities and Take the First Step Toward Your Future!
          </p>

          {/* Search Box */}
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
              <div className="input-group shadow">
                <span className="input-group-text bg-white">
                  <img src={assets.search_icon} alt="Search" width="18" />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Job title (e.g. Full Stack)"
                  ref={titleRef}
                />
                <input
                  type="text"
                  className="form-control"
                  placeholder="Location (e.g. US)"
                  ref={locationRef}
                />
                <button  onClick ={onSearch} className="btn btn-primary">Search</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos Section */}
      <section className="py-4 bg-white">
        <div className="container">
          <div className="card shadow-sm border-0">
            <div className="card-body d-flex justify-content-center align-items-center flex-wrap gap-4">
              <span className="fw-semibold text-secondary me-3">Trusted by</span>
              <img src={assets.microsoft_logo} alt="Microsoft" height="35" />
              <img src={assets.walmart_logo} alt="Walmart" height="35" />
              <img src={assets.accenture_logo} alt="Accenture" height="35" />
              <img src={assets.samsung_logo} alt="Samsung" height="35" />
              <img src={assets.amazon_logo} alt="Amazon" height="35" />
              <img src={assets.adobe_logo} alt="Adobe" height="35" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;