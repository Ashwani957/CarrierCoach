import React from 'react'
 
import {industries} from "../../../data/industries"
import OnboardingForm from "./_components/onboardingForm"
import { getUserOnboardingStatus } from  '../../../actions/user'
import {redirect} from "next/navigation"
const onboardingPage  = async() => {
    
   console.log("indsutries",industries)
   const {isOnborded} =await getUserOnboardingStatus()
   if(isOnborded){
    redirect("/dashboard")

   }
  return (
     <main>
        <OnboardingForm industries={industries}/>
     </main>
  )
}

export default onboardingPage; 
