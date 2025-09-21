 

import { getUserOnboardingStatus } from '../../../actions/user';
import { redirect } from 'next/navigation';
 
import { getIndustryInsight } from '../../../actions/dashboard';
     
 
import DashboardView from "./_components/dashboard-view"

export default async function IndustryInsightsPage() {
  const { isOnboarded } = await getUserOnboardingStatus();
  const insights=await getIndustryInsight()
 

  console.log("Insights are done Here ",insights)

  //If user onboarding status is false then we redirect to the onboarding page 

  if (!isOnboarded) redirect('/onboarding');


 

  return (
    <div className="container mx-auto">
    <DashboardView insights={insights}/>
    </div>
  );
}

