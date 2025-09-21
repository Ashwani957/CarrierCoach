"use client"
import {useState} from 'react'
import {useEffect} from "react"
import {generateQuiz} from "../../../../actions/interview"
import {saveQuizResult} from "../../../../actions/interview"
import QuizResult from "../_components/quiz-result"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card"
import {Button} from "../../../../components/ui/button"
import {RadioGroup, RadioGroupItem} from "../../../../components/ui/radio-group"
import {Label} from "../../../../components/ui/label"
import useFetch from "../../../../hooks/use-fetch"
import {BarLoader} from "react-spinners"
import { toast } from 'sonner'
import {Loader2} from "lucide-react"

const Quiz =()=>{
    const [currentQuestion, setCurrentQuestion]=useState(0);
    const [answers,setAnswers]=useState([]);
    const [showExplanation ,setShowExplanation]=useState(false);



    // with the help of this we generate the question for the quiz
    const {
        loading:generatingQuizLoader,
        fn:generateQuizFn,
        data:quizData,
    }=useFetch(generateQuiz)
// this generateQuiz is get from the actions folder where interview.js




// with the help of that we call the function saveResult present in the interview.js

const {
    loading:savingResult,
    fn:saveQuizResultFn,
    data:resultData,
    setData:setResultData,
}=useFetch(saveQuizResult)

console.log("resultData",resultData)

useEffect(()=>{
if(quizData){
    setAnswers(new Array(quizData.length).fill(null))
}
},[quizData])

// Here we handle the answer of the user 
const handleAnswer=(answer)=>{

// Example:
// If answers = ["Library", "Node.js", undefined],
// then newAnswers = ["Library", "Node.js", undefined].


    const newAnswers=[...answers];
    newAnswers[currentQuestion]=answer; 
    setAnswers(newAnswers);
}

// Here we handle the next question 

const handleNext=()=>{
    if(currentQuestion<quizData.length-1){
        setCurrentQuestion(currentQuestion+1);
        setShowExplanation(false)
    }
    else {
      // Here we call the finishiQuiz Method that help us to Save 
        finishQuiz()
    }
}


// calculate score function 

const calculateScore=()=>{
    let correct=0; 
    answers.forEach((answer,index)=>{
// Here we store the anser in the anser on the basis of index 

        if(answer===quizData[index].correctAnswer){
            correct++; 
        }
    });
    return (correct/quizData.length)*100
}


// startNewQuiz
  const startNewQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowExplanation(false);
    generateQuizFn();
    setResultData(null);
  };


// Here we calculate the result and store it in the database 
const finishQuiz=async()=>{
    console.log("finishQuiz is calling ")
    const score=calculateScore()
    try{
await saveQuizResultFn(quizData,answers,score)
toast.success("Quiz completed")
    }
    catch(err){
        toast.error(err.message|| "Failed to save quiz results ")
    }
}

// show the barloader until the quiz is generated 
if(generatingQuizLoader){
    return  <BarLoader className="mt-4" width={"100%"}    color="#ffffff"></BarLoader>
}

 

// show results if quiz is completed

if(resultData){
    
    return (
        <div className="mx-2">
            <QuizResult result={resultData} onStartNew={startNewQuiz}/>

        </div>

    )
}



if(!quizData){
    return <>
   <Card className="mx-2">
        <CardHeader>
          <CardTitle>Ready to test your knowledge?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This quiz contains 10 questions specific to your industry and
            skills. Take your time and choose the best answer for each question.
          </p>
        </CardContent>
        <CardFooter>
          <Button onClick={generateQuizFn} className="w-full bg-white text-black" variant="outline"  >
            Start Quiz
          </Button>
        </CardFooter>
      </Card>
    </>
}


// Here we have one array of question that are store in quizData[currentQuestion] is the current index of it 
const question=quizData[currentQuestion]
      console.log("question of quiz",question)

    return(
        <Card className="mx-2">
        <CardHeader>
            {/* 1 of 5 this will tell the current number of the question and total lenght of the question  */}
          <CardTitle>Question{currentQuestion+1} of {quizData.length}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-lg font-medium">{question.question}</p>
          <RadioGroup className="space-y-2"
          onValueChange={handleAnswer}
          value={answers[currentQuestion]} // we use this because any value we selected is visible 
          >
            {
            question.options.map((option,index)=>{
                return (
          <div className="flex items-center space-x-2" key={index}>
          <RadioGroupItem value={option} id={`option-${index}`} className="text-white" />
         <Label htmlFor={`option-${index}`}>{option}</Label>
          </div>
                )           
            })}
</RadioGroup>

       {showExplanation && (
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <p className="font-medium">Explanation:</p>
            <p className="text-muted-foreground">{question.explanation}</p>
          </div>
        )}
        </CardContent>
        <CardFooter>
        {!showExplanation && (
          <Button
            onClick={() => setShowExplanation(true)}
            variant="outline"
            disabled={!answers[currentQuestion]}
          >
            Show Explanation
          </Button>
        )}
        
        {/* keep the button disabled when no answer is selected or while saving the Result  */}
        <Button onClick={handleNext}   disabled={!answers[currentQuestion] || savingResult} className="ml-auto bg-gray-500  text-white">
            {savingResult && (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" width={"100%"} color="gray" />
          )}
          {currentQuestion < quizData.length - 1
            ? "Next Question"
            : "Finish Quiz"}
        </Button>
        </CardFooter>
      </Card>
    )
}

export default Quiz 