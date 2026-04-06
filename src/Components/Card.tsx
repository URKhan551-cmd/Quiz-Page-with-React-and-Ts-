import React from 'react'
// import  Button  from './Button';
import type { Question } from '../Utils/Questions'

interface Props  {
     question: Question;
     selected? : string;
     onAnswer: (answer: string) => void;
    // callback: any;
    // userAnswer: boolean;
    // questionNr: number;
    // totalQuestions: number
}



export const Card: React.FC<Props> = ({
    question,
    selected,
    onAnswer,
     
     }: Props) => {
    
    // ✅ Fix 1: Guard — if question or options is not ready, render nothing
    if (!question || !question.options) return null;

  return (
    <div>
    <div>Card</div>
          <h2>{question.question}</h2>
           {/* ✅ Fix 2: Fallback to empty array so .map() never runs on undefined */}
          {(question.options ?? []).map((opt) => {
              const isSelected = selected === opt;
              const isCorrect = opt === question.correctAnswer;

              return (
                  <button
                      key={opt}
                      onClick={() => !selected && onAnswer(opt)}
                      disabled={!!selected}
                      style={{ 
                          backgroundColor : isSelected ? isCorrect ? 'green' : 'red' : 'lightgray'
                      }}
                  >{opt}</button>

              )
          })}
         
   
    </div>
  )
}

