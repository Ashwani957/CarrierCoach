'use client'
import React from 'react'
import {useForm} from "react-hook-form"
// import { onboardingSchema } from '../app/lib/schema'
import {onboardingSchema} from "../../../lib/schema"
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card"
 
import {industries} from "../../../../data/industries"
import {Label} from "../../../../components/ui/label"
import { Input } from '../../../../components/ui/input'
import { Textarea } from '../../../../components/ui/textarea'
import {Button} from "../../../../components/ui/button"
import {updateUser} from "../../../../actions/user"
import useFetch from "../../../../hooks/use-fetch"
 

import { useEffect } from 'react' 
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
const OnboardingForm = () => {

const [selectedIndustry,setSelectedIndustry]=useState(null)
const router=useRouter();

//useFetch is a usedefine Hook 

const {loading:updateLoading,
  fn:updateUserFn, 
  data:updateResult
}=useFetch(updateUser)


 
 const {register,handleSubmit,formState:{errors},setValue,watch,} = useForm(
    {
      resolver:zodResolver(onboardingSchema),
    }
  )
  const onSubmit=async(value)=>{
    // Here we call the update User function that is present in the action folder 

 console.log("New values ")
 
    console.log(value.experience)
    console.log("sub industry ",value.subIndustry)
    console.log(value.industry)
    console.log(value.bio)
    console.log(value.skills)

    try{
    const formattedIndusty=`${value.industry}-${value.subIndustry.toLowerCase().replace(/ /g, "-")}`
    console.log("formatted industry",formattedIndusty)
      await updateUserFn({
        ...value,
        industry:formattedIndusty
      })
  
    }
    catch(error){
      console.log("onboarding error:",error)

    }

  }
  // Run when the updateResult, and UpdateLoading
  useEffect(()=>{
    // Means when the updateResult and udateLoading is false then  means data is fetch successfully 
    if(updateResult?.success && !updateLoading){
toast.success("Profile Update Successfully")
router.refresh()
//After profile update successfully then we redirect to the dashboard page and refresh the page 
router.push("/dashboard")

    }

  },[updateResult,updateLoading])

//   It become true when we have industry value 
  const watchIndustry=watch("industry")
  return (
    <div  className="flex items-center justify-center bg-background">
    <Card className="w-full max-w-lg mt-10 mx-2">
  <CardHeader>
    <CardTitle className="gradient-title text-4xl">Complete your Profile</CardTitle>
    <CardDescription>Select your industry to get personalized career insight and recommendations</CardDescription>
  </CardHeader>
  <CardContent>
    {/* This HandleSubmit function are provided by the useForm hook  */}
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      {/* for Industry */}
      <div>
        <Label htmlFor="industry" className="mb-3.5">Industry</Label>
      <Select className="space-y-2"
      onValueChange={(value)=>{
        setValue("industry",value);
        // Here we find the Particular industry from the array of industry so that we can get the particular fields of it 
        setSelectedIndustry(
          industries.find((industry)=>industry.id===value)
        )
        setValue("subIndustry","")
      }}
      >
  <SelectTrigger id="industry" className="w-[460px]">
    <SelectValue placeholder="select an industry"  />
  </SelectTrigger>
  <SelectContent  className="bg-black text-white">
    {industries.map((industry)=>{
     return <SelectItem value={industry.id} key={industry.id}>{industry.name}</SelectItem>
    })}
     
  </SelectContent>

</Select>
{errors.industry && (
  // This will through and error when user try to submit the form without selecting an industry

  <p className="text-sm text-red-500">
    {errors.industry.message}
  </p >
)}

      </div>

{/* For subIndusty  */}

{/* Here we add the validatiaon if the industry is selected then we need to choose the subIndsutry wiht the help of watch in the react hook form  */}

{ watchIndustry && 
<div className="mt-5">
        <Label htmlFor="SubIndustry" className="mb-3.5">Specilization</Label>
      <Select className="space-y-2"
      onValueChange={(value)=>{
         setValue("subIndustry",value)
      }}
      >
  <SelectTrigger id="industry" className="w-[460px]">
    <SelectValue placeholder="select an industry"  />
  </SelectTrigger>
  <SelectContent  className="bg-black text-white">
    {selectedIndustry?.subIndustries.map((industry)=>{
     return <SelectItem value={industry} key={industry}>{industry}</SelectItem>
    })}
  </SelectContent>
</Select>
{errors.industry && (
  // This will through and error when user try to submit the form without selecting an industry
  <p className="text-sm text-red-500">
    {errors.industry.message}
  </p >
)}

      </div>
}

{/* Year of Experirence  */}

 <div className="space-y-2">
              <Label htmlFor="experience">Years of Experience</Label>
              <Input
                id="experience"
                type="number"
              
                placeholder="Enter years of experience"
                {...register("experience")}
              />
              {errors.experience && (
                <p className="text-sm text-red-500">
                  {errors.experience.message}
                </p>
              )}
 </div>

{/* Skills  */}


      <div className="space-y-2">
              <Label htmlFor="skills">Skills</Label>
              <Input
                id="skills"
                placeholder="e.g., Python, JavaScript, Project Management,HealthCare "
                {...register("skills")}
              />
              <p className="text-sm text-muted-foreground">
                Separate multiple skills with commas
              </p>
              {errors.skills && (
                <p className="text-sm text-red-500">{errors.skills.message}</p>
              )}
            </div>



{/* Bio  */}
<div className="space-y-2">
        <Label htmlFor="bio" className="mb-3.5">Professional Bio</Label>
      <Textarea
      id="bio"
      min="0"
      max="50"
      placeholder="Tell us about your professional background ..."
      {...register("bio")}
      />   

     {
      errors.bio && (
        <p className="text-sm text-red-500"> 
        {errors.bio.message}
        </p>
      )
     }
</div>
<Button type="submit"  className="w-full bg-amber-50 text-black" disabled={updateLoading}>
  {/* Means when the UpdateLoading is true then we need to show the saving button other wise show the Complete Profile Button  */}
  {
    updateLoading ? (
      <>
      <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
      saving 
      
      </>
    ):("Complete Profile ")
  }
</Button>

    </form>
  </CardContent>
 
</Card>
    </div>
  )
}

export default OnboardingForm; 
