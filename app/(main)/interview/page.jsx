import React from 'react'
import {getAssessments} from "../../../actions/interview"
import PerformanceChart from "../interview/_components/performance-chart"
import QuizList from "../interview/_components/quiz-list"
import StatsCards from "../interview/_components/stats-cards"

const InterviewPage = async() => {

    const assessments = await getAssessments();
  return (
   <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-6xl font-bold gradient-title">
          Interview Preparation
        </h1>
      </div>
      <div className="space-y-6">
        <StatsCards assessments={assessments} />
        <PerformanceChart assessments={assessments} />
        <QuizList assessments={assessments} />
      </div>
    </div>
  );
  
}

export default InterviewPage ; 
 