import React from 'react'
import {Card, CardContent, CardHeader, CardTitle} from "../../../../components/ui/card"
import { Brain, Target, Trophy } from 'lucide-react';

// we pass the assessments from the page.jsx

const StatsCards = ({assessments}) => {

    const getAverageScore=()=>{
        if(!assessments?.length) return 0 ; 
        // zero will be the initial value that we need it 
        const total=assessments.reduce(
            (sum,assessments)=>sum+assessments.quizScore,0
        );
        return (total/assessments.length).toFixed(1);
    };
    
    // Get the latest assessment 

console.log("Assessments+",
    
)


// This will provide the latest assessment 

    const getLatestAssessment=()=>{
        if(!assessments?.length) return null ; 
        return assessments[0]
    }


    const getTotalQuestions=()=>{
      if(!assessments?.length) return 0   ; 
      return assessments.reduce(
        (sum,assessment)=>sum+assessment.questions.length,0
      )
    };

  return (
    <div className="grid gap-4 md:grid-cols-3">
     <Card >
      <CardHeader className="flex flex-row  items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Average Score</CardTitle>
        <Trophy className="h-4 w-4 text-muted-foreground"/>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{getAverageScore()}%</div>
        <p className="text-xs text-muted-foreground">
          Across All assessments
        </p>
      </CardContent>
    </Card>

{/* Second card for it  */}

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Questions Practiced
            </CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getTotalQuestions()}</div>
            <p className="text-xs text-muted-foreground">Total questions</p>
          </CardContent>
        </Card>



{/* Third  card for it  */}

     <Card >
      <CardHeader className="flex flex-row  items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Lastest Score</CardTitle>
        <Target className="h-4 w-4 text-muted-foreground"/>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
        {getLatestAssessment()?.quizScore.toFixed(1)||0}%
          </div>
        <p className="text-xs text-muted-foreground">
         More Recent Quiz
        </p>
      </CardContent>
    </Card>


    </div>
  )
}

export default  StatsCards
