import { getResume } from "../../../actions/resume"
import React from 'react'
import ResumeBuilder from "./_components/resume-builder"
const ResumePage= async() => {
// this function are used to get the resume from the database 
   const resume = await getResume()
  return (
    <div className="container mx-auto py-6">
    <ResumeBuilder initialContent={resume?.content}/>
    </div>
  )
}

export default ResumePage;
