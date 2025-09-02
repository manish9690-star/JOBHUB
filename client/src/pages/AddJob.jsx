
import React, { useEffect, useRef, useState } from "react";
import { JobCategories, JobLocations } from "../assets/assets";
import Quill from "quill";
import "quill/dist/quill.snow.css"; // Quill CSS import
import { useContext } from "react";
import App from "../App";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";


const AddJob = () => {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("Bangalore");
  const [category, setCategory] = useState("Programming");
  const [level, setLevel] = useState("Beginner level");
  const [salary, setSalary] = useState(0);
  const [jobDescription, setJobDescription] = useState(""); // 🟢 Job description state

  const editorRef = useRef(null);
  const quillRef = useRef(null);
  const{backendUrl,companyToken}=useContext(AppContext)

  const onSubmitHandler=async(e)=>{
e.preventDefault()
try {
  const description =quillRef.current.root.innerHTML
  const{data}=await axios.post(backendUrl+'/api/company/post-job',
    {title,description,location,salary,category,level},
    {headers:{token:companyToken}}
  )
  if(data.success){
    toast.success(data.message)
    setTitle('')
    setTitle('')
    quillRef.current.root.innerHTML=""
  }
  else{
    toast.error(data.message)
  }
} catch (error) {
  toast.error(error.message)
  
}
  }

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
        modules: {
          toolbar: [
            ["bold", "italic", "underline", "strike"],
            [{ list: "ordered" }, { list: "bullet" }],
            [{ header: [1, 2, 3, false] }],
            ["link", "blockquote", "code-block"],
          ],
        },
      });

      // 🟢 Ye event listener description ko state me save karega
      quillRef.current.on("text-change", () => {
        setJobDescription(quillRef.current.root.innerHTML);
      });
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      title,
      jobDescription, // 🟢 Ab yaha proper description milega
      category,
      location,
      level,
      salary,
    });
    alert("Job Added Successfully ✅");
  };

  return (
    <form className="row g-3" onSubmit={onSubmitHandler}>
      {/* Job Title */}
      <div className="col-12">
        <label className="form-label fw-semibold">Job Title</label>
        <input
          type="text"
          className="form-control"
          placeholder="Type here"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          required
        />
      </div>

      {/* Job Description */}
      <div className="col-12">
        <label className="form-label fw-semibold">Job Description</label>
        <div
          ref={editorRef}
          className="border rounded"
          style={{ minHeight: "80px", maxHeight: "100px", overflowY: "auto" }} // 🔹 Chota kar diya
        ></div>
      </div>

      {/* Job Category */}
      <div className="col-md-4">
        <label className="form-label fw-semibold">Job Category</label>
        <select
          className="form-select"
          onChange={(e) => setCategory(e.target.value)}
          value={category}
        >
          {JobCategories.map((cat, i) => (
            <option key={i} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Job Location */}
      <div className="col-md-4">
        <label className="form-label fw-semibold">Job Location</label>
        <select
          className="form-select"
          onChange={(e) => setLocation(e.target.value)}
          value={location}
        >
          {JobLocations.map((loc, i) => (
            <option key={i} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      {/* Job Level */}
      <div className="col-md-4">
        <label className="form-label fw-semibold">Job Level</label>
        <select
          className="form-select"
          onChange={(e) => setLevel(e.target.value)}
          value={level}
        >
          <option value="Beginner level">Beginner level</option>
          <option value="Intermediate level">Intermediate level</option>
          <option value="Expert level">Expert level</option>
        </select>
      </div>

      {/* Job Salary */}
      <div className="col-md-6">
        <label className="form-label fw-semibold">Job Salary</label>
        <input
          type="number"
          className="form-control"
          placeholder="Enter salary"
          onChange={(e) => setSalary(e.target.value)}
          value={salary}
          required
        />
      </div>

      {/* Submit Button */}
      <div className="col-12">
        <button type="submit" className="btn btn-dark px-4">
          ADD
        </button>
      </div>
    </form>
  );
};

export default AddJob;