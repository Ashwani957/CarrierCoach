"use client"
import { useState } from 'react'
import { Download, Save,Edit ,Monitor,AlertTriangle} from 'lucide-react'
import { Button } from '../../../../components/ui/button'
import React from 'react'
import {Tabs,TabsList,TabsTrigger,TabsContent} from '../../../../components/ui/tabs'
import { zodResolver } from '@hookform/resolvers/zod'
import {resumeSchema} from "../../../lib/schema"
import { Controller, useForm } from 'react-hook-form'
import useFetch from './../../../../hooks/use-fetch';
import {saveResume} from '../../../../actions/resume'
import { Input } from '../../../../components/ui/input'
import { useEffect } from 'react'
import {Textarea} from "../../../../components/ui/textarea"
import EntryForm from "./entry-form"
import { useUser } from "@clerk/nextjs";
import MDEditor from "@uiw/react-md-editor";
import {entriesToMarkdown} from "../../../lib/helper"
import {Loader2} from "lucide-react";
import {toast} from "sonner"
// import {html2pdf} from "html2pdf.js"
import html2pdf from "html2pdf.js/dist/html2pdf.min.js"
const ResumeBuilder = ({initialContent}) => {
    const [activeTab,setActiveTab]=useState("edit")
    const [resumeMode, setResumeMode]=useState("preview")
    // markdown template use and create its state Here 
    const [previewContent,setPreviewContent]=useState(initialContent)
    // we will take the user from the clerk 
 const user =useUser()
 console.log("result preview",user.user.firstName)
//State of the pdf that we generating || just for laoding purpose 

const[isGenerating,setIsGenerating]=useState(false)



    // zod resolver are used to connect our form with zod schema 
 const {control, register, handleSubmit,watch,formState:{errors}} =  useForm({
      resolver:zodResolver(resumeSchema),
      defaultValues:{
        contactInfo:{},
        summary:"",
        skills:"",
        experience:[],
        education:[],
        projects:[], 
      }
    })

    const {
      loading:isSaving,
      fn:saveResumefn,
      data:saveResult,
      error:saveError,
    }=useFetch(saveResume)

    // when we write something in the form then we need to update the markdown in the real time 


    const formValues=watch(); 

    // Means if we have already a content of resume then select it 
    useEffect(()=>{
      if(initialContent) setActiveTab("preview")
    },[initialContent])


// we will update the form value when the formValues and activeTab will be change 
useEffect(()=>{
  if(activeTab=="edit"){
    const newContent=getCombinedContent();
    setPreviewContent(newContent?newContent:initialContent);

  }

},[formValues,activeTab])



// This will convert the contact information to the markdown format so that we can display it in the 
const getContactMarkdown=()=>{
  const {contactInfo}=formValues;
  const parts=[];
if(contactInfo.email) parts.push(`📧${contactInfo.email}`);
if(contactInfo.mobile) parts.push(`📱${contactInfo.mobile}`);
if(contactInfo.linkedin) parts.push(`💼 [LinkedIn] (${contactInfo.linkedin})`);
if(contactInfo.twitter) parts.push(`🐦 [Twitter] (${contactInfo.twitter})`);

return parts.length >0 
  ?`## <div align="center"> ${user.user.fullName} </div>
  \n\n<div align="center">\n\n${parts.join(" | ")}\n\n</div>`:"";

}

 

// This function will convert the form data into the markdown content 
const getCombinedContent=()=>{
  const {summary,skills, experience,education,projects}=formValues;
  return [
    getContactMarkdown(),
    summary && `## Professinal summary\n\n${summary}`,
    skills && `## Skills\n\n${skills}`,
    entriesToMarkdown(experience,"Work Experience"),
    entriesToMarkdown(education,"Education"),
    entriesToMarkdown(projects,"Projects")
  ]
  .filter(Boolean)
  .join("\n\n")
}




useEffect(()=>{
  if(saveResult && !isSaving){
    toast.success("Resume Saved successfully");
  }
  if(saveError){
    toast.error(saveError.message||"Failed to save resume ")
  }
},[saveResult,saveError,isSaving])





    const onSubmit=async (data)=>{
      try{
       
    
        // In previewContent we  have all the data 
        await saveResumefn(previewContent)
        toast.success("Resume Saved successfully")
      }
      catch(error){
console.log("Save error:",error)
      }
    }

const generatePDF=async()=>{
  setIsGenerating(true);
  try{
const element=document.getElementById("resume-pdf");
// This are the option that tell me about the apperance of it 
const opt={
  margin:[15,15],
  filename:"resume.pdf",
  image:{type:"jpeg",quality:0.98},
  html2canvas:{scale:2},
  jsPDF:{unit:"mm",format:"a4",orientation:"portrait"},
}
await html2pdf().set(opt).from(element).save()
  }
  catch(error){
    console.error("PDF generation error:",error)
  }
  finally {
    setIsGenerating(false)
  }
}



  return   (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-2">

    <h1 className="font-bold gradient-title text-5xl md:text-6xl">
        Resume Builder 
    </h1>
    {/*  Button to save resume */}

    <div className="space-x-2">
        {/* To save the resume */}
        <Button className="bg-red-700 " onClick={handleSubmit(onSubmit)}>
            {
              isSaving ? (
                <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
                Saving....
                 </>
              ):(
                <>
                <Save className="h-4 w-4"/>
                Save
                
                 </>
              )
            }
        </Button>
        {/* To Save the pdf  */}
        <Button className="bg-white text-black" onClick={generatePDF} disabled={isGenerating}>
           {
            isGenerating ? (
              <>
              <Loader2 className="h-4 w-4 animate-spin"/>
              Generating Pdf...
              
              </>
            ):(
              <>
              <Download className="h-4 w-4"/>
              Download Pdf
              </>
            )
           }
        </Button>
    </div>
      </div>

<Tabs value={activeTab} onValueChange={setActiveTab} className="mt-[10px]">
  <TabsList className="bg-gray-900">
    <TabsTrigger value="edit">Form</TabsTrigger>
    <TabsTrigger value="preview">Markdown</TabsTrigger>
  </TabsList>

  <TabsContent value="edit">
    <form className="space-y-8"  >
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Contact Information </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border rounded-lg bg-muted/50">
          {/* Email */}
            <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input
                {...register("contactInfo.email")}
                placeholder="you@email.com"
                error={errors.contactInfo?.email}
                />
                {
                  errors.contactInfo?.email && (
                    <p className="text-sm text-red-500">{errors.contactInfo.email.message}</p>
                  )
                }
              </div>

              {/*  Mobile Number*/}

                       <div className="space-y-2">
                          <label className="text-sm font-medium">Mobile Number</label>
                          <Input
                          {...register("contactInfo.mobile")}
                         type="tel"
                         placeholder="+1 324 567 8900"
                          error={errors.contactInfo?.mobile}
                          />
                          {
                            errors.contactInfo?.mobile && (
                              <p className="text-sm text-red-500">{errors.contactInfo.mobile.message}</p>
                            )
                          }
                        </div>
              {/* for linkdin profile  */}
                     <div className="space-y-2">
                          <label className="text-sm font-medium">LinkedIn URL</label>
                          <Input
                          {...register("contactInfo.linkedin")}
                          type="url"
                          placeholder="https://linkedin.com/in/your-profile"
                          error={errors.contactInfo?.linkedin}
                          />
                          {
                            errors.contactInfo?.linkedin && (
                              <p className="text-sm text-red-500">{errors.contactInfo.linkedin.message}</p>
                            )
                          }
                        </div>

                        {/* Just for twitter account  */}

                          <div className="space-y-2">
                          <label className="text-sm font-medium">Twitter/X Profile</label>
                          <Input
                          {...register("contactInfo.twitter")}
                          type="url"
                          placeholder="https://linkedin.com/in/your-profile"
                          error={errors.contactInfo?.linkedin}
                          />
                          {
                            errors.contactInfo?.twitter && (
                              <p className="text-sm text-red-500">{errors.contactInfo.twitter.message}</p>
                            )
                          }
                        </div>
            </div>
          </div>

              {/* Professional Summary */}

              <div className="space-y-4">
                <h3 className="text-lg font-medium">Professional Summary</h3>
                {/* if we use the third party like Textarea then we need to wrap it inside the controller component provided by the react hook form  */}
                <Controller
                name="summary"
                control={control}
                render={({field})=>(
                  <Textarea
                  {...field}
                  className="h-32"
                  placeholder="write a compelling Professional summary..."
                  error={errors.summary}
                  />
                )}                
                />
                {errors.summary&& (
                  <p className="text-sm text-red-500">{errors.summary.message}</p>
                )}

              </div>
{/* This is our skills sections  */}
        <div className="space-y-4">
                      <h3 className="text-lg font-medium">Skills</h3>
                      {/* if we use the third party like Textarea then we need to wrap it inside the controller component provided by the react hook form and this render are used to render all the fields like onchange, value , onblur etc     */}
                      <Controller
                      name="skills"
                      control={control}
                      render={({field})=>(
                        <Textarea
                        {...field}
                        className="h-32"
                        placeholder="List your key skills...."
                        error={errors.skills}
                        />
                      )}                
                      />
                      {errors.skills&& (
                        <p className="text-sm text-red-500">{errors.skills.message}</p>
                      )}
                    </div>
                    {/* Project Section  */}

                <div className="space-y-4">
                <h3 className="text-lg font-medium">Work Experience</h3>
                {/* if we use the third party like Textarea then we need to wrap it inside the controller component provided by the react hook form  */}
                <Controller
                name="experience"
                control={control}
                render={({field})=>(
                  // this field is a object provided by the react hook form which contain the field like name , onchange, value, onBlur, ref etch 
                    <EntryForm
                    type="experience"
                    entries={field.value}
                  // field.onChange is a special function from React Hook Form that updates the form state whenever your custom component changes its value.
                    onChange={field.onChange}
                                        
                     />                )}                
                />
                {errors.experience &&(
                  <p className="text-sm text-red-500">{errors.experience.message}</p>
                )}
              </div>

              {/* for project  */}
                              <div className="space-y-4">
                <h3 className="text-lg font-medium">Education</h3>
                {/* if we use the third party like Textarea then we need to wrap it inside the controller component provided by the react hook form  */}
                <Controller
                name="education"
                control={control}
                render={({field})=>(
                   <EntryForm
                    type="education"
                    entries={field.value} 
                    onChange={field.onChange}
                                        
                     />     
                )}                
                />
                {errors.education &&(
                  <p className="text-sm text-red-500">{errors.education.message}</p>
                )}
              </div>


{/* Project  */}
                <div className="space-y-4">
                <h3 className="text-lg font-medium">Projects</h3>
                {/* if we use the third party like Textarea then we need to wrap it inside the controller component provided by the react hook form  */}
                <Controller
                name="projects"
                control={control}
                render={({field})=>(
                    <EntryForm
                    type="projects" // this will be a type of array that we declare inside the lib/schema.js
                    entries={field.value}
                    onChange={field.onChange}              
                     />     
                )}                
                />
                {errors.projects &&(
                  <p className="text-sm text-red-500">{errors.projects.message}</p>
                )}
              </div>


    </form>
    </TabsContent>
    
  <TabsContent value="preview">
  <Button variant="link" type="button" className="mb-2" onClick={()=>
    setResumeMode(resumeMode==="preview"?"edit":"preview")
  }>
                {
                  resumeMode==="preview"?(
                    <>
                    <Edit className="h-4 w-4"/>
                   Edit Preveiw
                    </>
                  ):
                  (
                    <>
                    <Monitor className="h-4 w-4"/>
                    Show Preview
                    </>
                  )
                }
 </Button>

  
{/*  */}
  {activeTab === "preview" && resumeMode !== "preview" && (
            <div className="flex p-3 gap-2 items-center border-2 border-yellow-600 text-yellow-600 rounded mb-2">
              <AlertTriangle className="h-5 w-5" />
              <span className="text-sm">
                You will lose editied markdown if you update the form data.
              </span>
            </div>
          )}


            {/* Here we display the markdown  */}
            <div className="border rounded-lg">
              <MDEditor value={previewContent} onChange={setPreviewContent}
              height={800}
              preview={resumeMode}/>
              </div>

              {/* Generate the pdf for it  */}
              <div className="hidden"> 
                <div id="resume-pdf">
                  <MDEditor.Markdown
                  source={previewContent}
                  style={{
                    background:"white",
                    color:"black"
                  }}
                  />
                  </div>

              </div>


    </TabsContent>
</Tabs>

    </div>
  )
}

export default ResumeBuilder
