import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import{useNavigate}from 'react-router-dom'
import { toast } from 'react-toastify'

const RecruiterLogin = () => {


  const navigate=useNavigate()
  const [state, setState] = useState("Login")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [image, setImage] = useState(false)
  const [isTextDataSubmitted, setIsTextDataSubmitted] = useState(false)
  const {setShowRecruiterLogin,backendUrl,setCompanyToken,setCompanyData} = useContext(AppContext)

  const onSubmitHandler = async(e) => {
    e.preventDefault()
    if (state === "Sign Up" && !isTextDataSubmitted) {
       return setIsTextDataSubmitted(true)
    }

    try {
      if(state==="Login"){
        const{data}=await axios.post(backendUrl+'/api/company/login',{email,password})

        if(data.success){
          
          setCompanyData(data.company)
          setCompanyToken(data.token)
          localStorage.setItem('companyToken',data.token)
          setShowRecruiterLogin(false)
          navigate('/dashboard')
        }
        else{
          toast.error(data.message)
        }
      }
      else{
        const formData=new FormData()
        formData.append('name',name)
        formData.append('password',password)
        formData.append('email',email)
        formData.append('image',image)

        const {data}=await axios.post(backendUrl+'/api/company/register',formData)
        if(data.success){
        console.log(data);
        
          setCompanyData(data.company)
          setCompanyToken(data.token)
          localStorage.setItem('companyToken',data.token)
          setShowRecruiterLogin(false)
          navigate('/dashboard')
        }
        else{
          toast.error(data.message)
        }
      }
      
    } catch (error) {
      
    }
  }

  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [])

  return (
    <div 
      className="d-flex justify-content-center align-items-center position-fixed top-0 start-0 w-100 h-100" 
      style={{ background: "rgba(0,0,0,0.4)", zIndex: 1050 }}
    >
      <div 
        className="card shadow-lg p-4 position-relative border-0" 
        style={{ 
          width: "400px", 
          borderRadius: "20px", 
          background: "rgba(255,255,255,0.9)", 
          backdropFilter: "blur(10px)" 
        }}
      >
        <form onSubmit={onSubmitHandler}>
          <h3 className="text-center mb-2 fw-bold">Recruiter {state}</h3>
          <p className="text-center text-muted mb-4">
            Welcome back! Please {state === "Login" ? "sign in" : "sign up"} to continue
          </p>

          {state === "Sign Up" && isTextDataSubmitted ? (
            <div className="text-center mb-4">
              <label htmlFor="image" className="d-block cursor-pointer">
                <img
                  src={image ? URL.createObjectURL(image) : assets.upload_area}
                  alt=""
                  className="img-fluid mb-2 shadow-sm"
                  style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "50%" }}
                />
                <input onChange={e => setImage(e.target.files[0])} type="file" id="image" hidden />
              </label>
              <p className="text-muted">Upload Company <br /> Logo</p>
            </div>
          ) : (
            <>
              {state !== "Login" && (
                <div className="input-group mb-3">
                  <span className="input-group-text bg-white border-0 shadow-sm">
                    <img src={assets.person_icon} alt="" width="18" />
                  </span>
                  <input
                    onChange={e => setName(e.target.value)}
                    value={name}
                    type="text"
                    className="form-control border-0 shadow-sm"
                    placeholder="Company Name"
                    required
                  />
                </div>
              )}

              <div className="input-group mb-3">
                <span className="input-group-text bg-white border-0 shadow-sm">
                  <img src={assets.email_icon} alt="" width="18" />
                </span>
                <input
                  onChange={e => setEmail(e.target.value)}
                  value={email}
                  type="email"
                  className="form-control border-0 shadow-sm"
                  placeholder="Email Id"
                  required
                />
              </div>

              <div className="input-group mb-3">
                <span className="input-group-text bg-white border-0 shadow-sm">
                  <img src={assets.lock_icon} alt="" width="18" />
                </span>
                <input
                  onChange={e => setPassword(e.target.value)}
                  value={password}
                  type="password"
                  className="form-control border-0 shadow-sm"
                  placeholder="Password"
                  required
                />
              </div>
            </>
          )}

          {state === "Login" && (
            <p className="text-end text-primary small mb-3" style={{ cursor: "pointer" }}>
              Forgot Password?
            </p>
          )}

          <button type="submit" className="btn btn-primary w-100 mb-3 rounded-pill shadow-sm">
            {state === "Login" ? "Login" : isTextDataSubmitted ? "Create Account" : "Next"}
          </button>

          {state === "Login" ? (
            <p className="text-center">
              Don’t have an account?{" "}
              <span
                className="text-primary fw-bold"
                style={{ cursor: "pointer" }}
                onClick={() => setState("Sign Up")}
              >
                Sign Up
              </span>
            </p>
          ) : (
            <p className="text-center">
              Already have an account?{" "}
              <span
                className="text-primary fw-bold"
                style={{ cursor: "pointer" }}
                onClick={() => setState("Login")}
              >
                Login
              </span>
            </p>
          )}
        </form>

        {/* Modern Cross Icon */}
        <div 
          onClick={() => setShowRecruiterLogin(false)} 
          className="position-absolute top-0 end-0 m-3 d-flex justify-content-center align-items-center rounded-circle shadow-sm"
          style={{ 
            width: "30px", 
            height: "30px", 
            background: "rgba(255,255,255,0.9)", 
            cursor: "pointer", 
            transition: "0.2s" 
          }}
          onMouseOver={e => e.currentTarget.style.background = "#f8d7da"}
          onMouseOut={e => e.currentTarget.style.background = "rgba(255,255,255,0.9)"}
        >
          <img src={assets.cross_icon} alt="close" style={{ width: "14px" }} />
        </div>
      </div>
    </div>
  )
}

export default RecruiterLogin