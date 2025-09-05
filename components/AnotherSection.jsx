import React from 'react'
 
import { CardContent } from "../components/ui/card";
// import { Card } from "../../components/ui/card";

import { Card } from "../components/ui/card";
import { features } from "../data/features";
const AnotherSection = () => {
  return (
     <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
  <div className="container mx-auto px-4 md:px-6">
    <h2 className="text-3xl font-bold tracking-tighter text-center mb-12">Powerful Features for your Career Growth </h2>
    
    {/* Create the Grid  */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
      {features.map((features,index)=>{
      return (
        <Card key={index}
        className=" border hover:border-2 hover:scale-107  transition-transform duration-300 ease-in-out"
       >
   
  <CardContent className="pt-6 text-center flex flex-col items-center">
     <div className="flex flex-col items-center justify-center">
      {features.icon}
      <h3 className="text-xl font-bold mb-2">{features.title}</h3>
      <p className="text-muted-foreground">{features.description}</p>
     </div>

  </CardContent>
 
</Card>
      )
    })}</div>
  </div>
 </section>
  )
}

export default AnotherSection
