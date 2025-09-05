// import React from 'react'
 
// import {industries} from "../../../data/industries"
// // import onboardingForm from "../onboarding/_components/onboardingForm"
// import { getUserOnboardingStatus } from  '../../../actions/user'
// import {redirect} from "next/navigation"
// const IndustryInsightsPage=async()=>{

      
//        const {isOnborded} =await getUserOnboardingStatus()
//        if(!isOnborded){
//         redirect("/onboarding")
//        }

//   return (
//     <div>
//         <h1>IndustryInsight</h1>
//     </div>
//   )
// }

// export default IndustryInsightsPage ;



import { getUserOnboardingStatus } from '../../../actions/user';
import { redirect } from 'next/navigation';

export default async function IndustryInsightsPage() {
  const { isOnborded } = await getUserOnboardingStatus();

  if (!isOnborded) redirect('/onboarding');

  return (
    <div>
      <h1>Industry Insight</h1>
    </div>
  );
}

