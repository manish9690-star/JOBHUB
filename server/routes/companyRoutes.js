import express from 'express';
import {getCompanyData,getCompanyPostedJobs,loginCompany,registerCompany,changeJobApplicationStatus,changeVisibility,postJob,getCompanyJobApplicants} from '../controllers/companyController.js';
import upload from '../config/multer.js';
import { protectCompany } from '../middleware/authMiddleware.js';
const router=express.Router()

//register 
 router.post('/register',upload.single("image"),    registerCompany);

//login
 router.post('/login',loginCompany);

 //get company details
    router.get("/company", protectCompany ,getCompanyData);

    //post a job
    router.post("/post-job",protectCompany,postJob);

    //get Applicants Data for a company
    router.get("/applicants",protectCompany,getCompanyJobApplicants);

    //get company job list
    router.get("/list-jobs",protectCompany,getCompanyPostedJobs);

    //change Application status
    router.post("/change-status",protectCompany,changeJobApplicationStatus);

    //change Application visibility
    router.post("/change-visibility",protectCompany,changeVisibility);

export default router;
