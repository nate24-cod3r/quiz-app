import React, { useState } from 'react'

const QuestionCard = ({question, options, questionNumber, correctAnswer, onCorrectAnswer, onAnswerSelected}) => {

     const [selectedOption, setSelectedOption] = useState("")
     const isCorrect = selectedOption === correctAnswer

     function handleOptionClick(option){
      if(selectedOption === "")
        setSelectedOption(option)
        onAnswerSelected()
        
        if(option === correctAnswer){
          onCorrectAnswer()
        }
     }
      return (
    <div className='question-card'>
      <h3>Question {questionNumber}</h3>
      <h2>{question}</h2>

      <div className='options'>
        {options.map((option, index) => (
            <div className={selectedOption === option
             ? isCorrect 
             ? "option correct-option"
             : "option incorrect-option" 
               : "option" } key={index} onClick={()=> handleOptionClick(option)}>
                {option}
            </div>
        ))}
      </div>

      {selectedOption!=="" && (
        <div className='feedback'>
          {isCorrect ? (
            <p className='correct'>
              Correct answer!
            </p>
           ) : (
            <p className='incorrect'>
              Incorrect answer! Correct Answer: {correctAnswer}
            </p>
          )}
          
        </div>
      )}
          </div>
  )
}

export default QuestionCard
