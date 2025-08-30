import React from 'react'
import { assets } from '../assets/assets'

const AppDownload = () => {
  return (
    <div className="container-fluid bg-secondary py-5 text-white">
      <div className="container">
        <div className="row align-items-center">
          
          {/* Left side text & buttons */}
          <div className="col-md-6 text-center text-md-start">
            <h2 className="fw-bold mb-4">
              Download Mobile App For <br /> Better Experience
            </h2>
            
            <div className="d-flex justify-content-center justify-content-md-start gap-3">
              <a href="#">
                <img 
                  src={assets.play_store} 
                  alt="Google Play" 
                  className="img-fluid bg-white rounded p-1" 
                  style={{ maxWidth: "150px" }}
                />
              </a>
              <a href="#">
                <img 
                  src={assets.app_store} 
                  alt="App Store" 
                  className="img-fluid bg-white rounded p-1" 
                  style={{ maxWidth: "150px" }}
                />
              </a>
            </div>
          </div>

          {/* Right side image */}
          <div className="col-md-6 text-center mt-4 mt-md-0">
            <img 
              src={assets.app_main_img} 
              alt="App Promotion" 
              className="img-fluid"
              style={{ maxWidth: "350px" }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default AppDownload