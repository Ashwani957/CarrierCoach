'use client'

import React from 'react'
 
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  BriefcaseIcon,
  LineChart,
  TrendingUp,
  TrendingDown,
  Brain,
} from "lucide-react";


import { Badge } from "../../../../components/ui/badge";


import {format,formatDistanceToNow} from "date-fns"

// import { Card, CardContent, CardHeader, CardTitle } from '@select/components/ui/card';
import {Card, CardContent, CardHeader, CardTitle,CardDescription } from "../../../../components/ui/card"
import {Progress} from "../../../../components/ui/progress"
// import {Progress} from "@components/ui/progress.jsx"



const DashboardView = ({insights}) => {

  console.log("dashboard-view",insights)
  console.log("salrayRanges",insights.salaryRanges)
  

  const salaryData=insights.salaryRanges.map((range)=>({
    name:range.role,
    min:range.min/1000,
    max:range.max/1000,
    median:range.median/1000,
  }))

  console.log("salaryData",salaryData)

  const getDemandLevelColor=(level)=>{
    switch(level.toLowerCase()){
      case"high":
      return "bg-green-500"; 
      case"medium":
      return "bg-yellow-500";
      case "low" : 
      return "bg-red-500"

      default:
        return "bg-gray-500"

    }
  }

    const getMarketOutlookInfo = (outlook) => {
    switch (outlook.toLowerCase()) {
      case "positive":
        return { icon: TrendingUp, color: "text-green-500" };
      case "neutral":
        return { icon: LineChart, color: "text-yellow-500" };
      case "negative":
        return { icon: TrendingDown, color: "text-red-500" };
      default:
        return { icon: LineChart, color: "text-gray-500" };
    }
  };

// Here we return the market outlook value 
// we store the jsx like compoennt in it so we can use as a component
  const OutlookIcon = getMarketOutlookInfo(insights.marketOutlook).icon;
  const outlookColor = getMarketOutlookInfo(insights.marketOutlook).color;

  //This will Print the date from 
const lastUpdatedDate=format (new Date(insights.lastUpdated),"dd/MM/yyyy");

// It will provide the distance between the current date and the last date udpated 
const nextUpdateDistance=formatDistanceToNow(

  new Date(insights.nextUpdate),
  {addSuffix:true}

)


  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <Badge variant="outline" >{lastUpdatedDate}</Badge>
      </div>

{/* for card  */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  {/* first card */}
    <Card >
      <CardHeader className="flex flex-row  items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Market Outlook</CardTitle>
        <OutlookIcon className={`h-4 w-4 ${outlookColor}`}/>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{insights.marketOutlook}</div>
        <p className="text-xs text-muted-foreground">
          Next update {nextUpdateDistance}
        </p>
      </CardContent>
    </Card>
    
{/*second card  */}
 <Card >
      <CardHeader className="flex flex-row  items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Industry Growth </CardTitle>
               <OutlookIcon className={`h-4 w-4 ${outlookColor}`}/>
      </CardHeader>

      <CardContent>
        <div className="text-2xl font-bold">{insights.growthRate.toFixed(1)}%</div>
        <div className="text-xs text-muted-foreground">
        <Progress value={insights.growthRate} className="mt-2"/>
        </div>
      </CardContent>

    </Card>



{/* third card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Demand Level</CardTitle>
              <BriefcaseIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{insights.demandLevel}</div>
              <div
                className={`h-2 w-full rounded-full mt-2 ${getDemandLevelColor(
                  insights.demandLevel
                )}`}
              />
            </CardContent>
          </Card>


  {/* fourth card */}
           <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Top Skills</CardTitle>
              <Brain className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1">
                {insights.topSkills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="bg-gray-700">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

</div>

          {/* Here know we need to render the charts  */}

         <Card>
    <CardHeader>
          <CardTitle>Salary Ranges by Role</CardTitle>
          <CardDescription>
            Displaying minimum, median, and maximum salaries (in thousands)
          </CardDescription>
        </CardHeader>
            <CardContent>
                    <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={salaryData}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              {/* active means chart is active , or not , payload contain the data ,  label is the name  */}
              <Tooltip
           content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-background border rounded-lg p-2 shadow-md">
                          <p className="font-medium">{label}</p>
                          {
                            payload.map((item) => (
                            <p key={item.name} className="text-sm">
                              {item.name}: ${item.value}K
                            </p>
                          ))}
                        </div>
                      );
                    }
                    return null;
                  }}
                />

              <Bar dataKey="min" fill="#8884d8"  name="Min Salary (k)" />
              <Bar dataKey="median" fill="#8884d8"  name="Median Salray (k)"/>
              <Bar dataKey="max" fill="#475569"  name="Max Salary (k)"/>
         
            </BarChart>
          </ResponsiveContainer>
                    </div>
            </CardContent>
          </Card>

          {/* Industry Trends  */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Key Industry Trends</CardTitle>
            <CardDescription>
              Current trends shaping the industry
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {insights.keyTrends.map((trend, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="h-2 w-2 mt-2 rounded-full bg-white" />
                  <span>{trend}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recommended Skills</CardTitle>
            <CardDescription>Skills to consider developing</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {insights.recommendedSkills.map((skill) => (
                <Badge key={skill} variant="outline">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>


    </div>
  )
}

export default DashboardView
