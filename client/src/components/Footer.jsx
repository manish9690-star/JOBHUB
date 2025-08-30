import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className="bg-light text-dark py-3 mt-5 shadow-sm">
      <div className="container d-flex justify-content-between align-items-center flex-wrap">
        
        {/* Left: Logo */}
        <div className="mb-2 mb-md-0">
          <img width={160} src={assets.logo} alt="Logo" />
        </div>

        {/* Center: Copyright */}
        <div className="text-center mb-2 mb-md-0">
          <p className="mb-0 fw-medium">
            © Greatstack.Dev | All rights reserved.
          </p>
        </div>

        {/* Right: Social Icons */}
        <div className="d-flex gap-3">
          <a href="#">
            <img width={32} src={assets.facebook_icon} alt="Facebook" />
          </a>
          <a href="#">
            <img width={32} src={assets.twitter_icon} alt="Twitter" />
          </a>
          <a href="#">
            <img width={32} src={assets.instagram_icon} alt="Instagram" />
          </a>
        </div>

      </div>
    </footer>
  )
}

export default Footer