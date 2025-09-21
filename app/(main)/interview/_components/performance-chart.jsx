"use client"

import { format } from 'date-fns'
import { useState
  
 } from 'react'
 import { useEffect } from 'react'
import React from 'react'
 
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../../components/ui/card'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { X } from 'lucide-react'
  
 const PerformanceChart = ({assessments}) => {

  const [chartData,setChartData]=useState([])

 useEffect(()=>{
  if(assessments){
    const formatData=assessments.map((assessment)=>(
      {
        // date:format(new Date(assessments.createAt),"MMM dd"),
         date: format(new Date(assessment.createdAt), "MMM dd, yyyy"), // ✅ Corrected field & format
      score: assessment.quizScore, // ✅ Use assessment not assessments
      }
    ))
    setChartData(formatData)
  }
 },[assessments])

  return (
    <Card>
  <CardHeader>
    <CardTitle className="gradient-title text-3xl md:text-4xl">Performance Trend</CardTitle>
    <CardDescription>Your quiz scores over time </CardDescription>
    <CardAction>Card Action</CardAction>
  </CardHeader>
  <CardContent>
   <div className="h-[300px]">
<ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={chartData}
      >
        <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="date"/>
      <YAxis domain ={[0,100]}/>
      
       <Tooltip
                content={({ active, payload }) => {
                  if (active && payload?.length) {
                    return (
                      <div className="bg-background border rounded-lg p-2 shadow-md">
                        <p className="text-sm font-medium">
                          Score: {payload[0].value}%
                          {console.log("payload in the performance-chart",payload)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {payload[0].payload.date}
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
        
        <Line type="monotone" dataKey="score" stroke="#ffffff"  strokeWidth={2} />
        
      </LineChart>
    </ResponsiveContainer>
   </div>
  </CardContent>
 
</Card>
  )
}


export default PerformanceChart; 