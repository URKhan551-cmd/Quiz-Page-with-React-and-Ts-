import React, { useState } from "react"
import { useQuestions } from "./Utils/shuffleHook";

import { Card } from "./Components/Card";
import {useTimer } from "./Utils/TimerHook";

//  const totalQuestions = 10;

// type AnswerObject = {
//   question: string;
//   answer: string;
//   correct: boolean;
//   correctAnswer: string;
// }



function App() {
  const { data, isLoading, isError } = useQuestions();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState<Record<string, string>>({})
 const [result, setResult] = useState(false)


  const currentQuestion = data?.[currentIndex];

  const { time, reset } = useTimer(10, () => handleNext());

  const handleAnswer = (answer: string) => {
    if(!currentQuestion)  return;

    setAnswer((prev) => ({
      ...prev,
      [currentQuestion.id]: answer,
    }))
  };

  const handleNext = () => {
    reset();

    if (!data) return;
    if(currentIndex + 1 < data.length){
      setCurrentIndex((prev) => prev + 1)
    } else {
      setResult(true);
    }
  }
 
  const score = data?.reduce((acc, question) => {
    if (answer[question.id] === question.correctAnswer) {
      return acc + 1;
    }
    return acc
  }, 0)

  if (isLoading) return <p>Loading Questions ...</p>;
  if (isError) return <p>Failed to load questions</p>;

  if(result){
        return (
          <div>
            <h1>Quiz Completed 🎉</h1>
            <h2>
              {score} / {data?.length}
            </h2>
            <button onClick={()=> window.location.reload()}>
              Reset
            </button>
          </div>
        );
      };

  
  return (
    <div>
      <h1>Quiz App</h1>
     
      <p>
        Question: {currentIndex + 1} / {data?.length}
      </p>
      <p>⏱ Time Left: {time}s</p>
      {
        currentQuestion && (
          <Card 
            question={currentQuestion}
            selected={answer[currentQuestion.id]}
            onAnswer={handleAnswer}
          />
        )      }

      

      <p className="score">Your questions, {score}:  answered</p>
      
    
      

      {/* <Card
        questionNr={number + 1}
        totalQuestions={totalQuestions}
        question={questions[number].question}
        answers={question[number].answers}
        userAnswer={userAnswer ? userAnswer[number] : undefined}
        callback={checkAnswer}
      /> */}

      
      <button className="next" onClick={handleNext}>Next Question</button>

          <ul>
            <li>
             <p>
                Explore New Languages and Ideas
              </p>
            </li>
            <li>
              <p>
                Learn more about this project
              </p>
            </li>
          </ul>
        </div>
  )
}

export default App
