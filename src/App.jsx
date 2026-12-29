import { useState, useEffect } from 'react';
import './App.css'
import QuestionCard from './components/QuestionCard';

function App() {

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [timeLeft, setTimeLeft, ] = useState(15)
  const [quizFinshed, setQuizFinshed] = useState(false)
  

  const questions = [
{
id: 1,
question: "Which language is used for React?",
options: ["Python", "Javascript", "C++", "Java"],
correctAnswer: "Javascript"
},
{
id: 2,
question: "What is JSX?",
options: [
"A JavaScript framework",
"A syntax extension for JavaScript",
"A CSS preprocessor",
"A database query language"
],
correctAnswer: "A syntax extension for JavaScript"
},
{
id: 3,
question: "Which hook is used to manage state in a functional component?",
options: ["useEffect", "useState", "useContext", "useRef"],
correctAnswer: "useState"
},
{
id: 4,
question: "What is the correct way to pass data from a parent to a child component?",
options: ["Using state", "Using props", "Using refs", "Using context"],
correctAnswer: "Using props"
},
{
id: 5,
question: "Which method is used to render a React element to the DOM?",
options: ["ReactDOM.render()", "React.render()", "DOM.render()", "ReactDOM.mount()"],
correctAnswer: "ReactDOM.render()"
},
{
id: 6,
question: "What does the useEffect hook do?",
options: [
"Manages component state",
"Performs side effects in functional components",
"Creates a new component",
"Handles routing"
],
correctAnswer: "Performs side effects in functional components"
},
{
id: 7,
question: "What is the virtual DOM in React?",
options: [
"A direct copy of the real DOM",
"A lightweight in-memory representation of the real DOM",
"A CSS framework",
"A browser API"
],
correctAnswer: "A lightweight in-memory representation of the real DOM"
},
{
id: 8,
question: "How do you conditionally render a component in React?",
options: [
"Using if statements or ternary operators",
"Using the switch keyword only",
"Using the renderIf() method",
"Using the conditional() function"
],
correctAnswer: "Using if statements or ternary operators"
},
{
id: 9,
question: "Which of the following is NOT a built-in React hook?",
options: ["useState", "useEffect", "useFetch", "useReducer"],
correctAnswer: "useFetch"
},
{
id: 10,
question: "What is the purpose of 'key' prop in React lists?",
options: [
"To style list items",
"To help React identify which items have changed",
"To sort the list",
"To encrypt list data"
],
correctAnswer: "To help React identify which items have changed"
}
];

const question = questions[currentQuestion]

useEffect(()=>{
  if(answered, quizFinshed){
    return;
  }
  if(timeLeft === 0){
    setAnswered(true)
    return
  }

  const timer = setTimeout(()=>{ //timer from 15
    setTimeLeft(timeLeft - 1)
  }, 1000) //1000 milliseconds = 1 second

  return () => clearTimeout(timer)
}, [timeLeft, answered, quizFinshed])

  function handleCorrectAnswer(){
    setScore(score+1);
  }

  function handleNextQuestion(){
    if(!answered){
      return  
    }
    if(currentQuestion+1 < questions.length){
      setCurrentQuestion(currentQuestion+1);
      setAnswered(false);
      setTimeLeft(15)
    }
    else{
      setQuizFinshed(true)
    }
    
  }
  function restartQuiz(){
    setCurrentQuestion(0);
    setScore(0);
    setAnswered(false)
    setTimeLeft(15)
    setQuizFinshed(false)
  } 

  const progress = ((currentQuestion + (answered ? 1 : 0)) / questions.length)*100



  if(quizFinshed){
    const percentage = Math.round(Math.round((score/questions.length) * 100))

    return (
      <div>
        <h1>Quiz Completed</h1>
        <h2>Your Final Score</h2>
        <h1>{score} / {questions.length}</h1>
        <h3>You Got {percentage}%!</h3>
        <p>
          {percentage >= 75 ? "Excellent work!" : percentage>= 50? "Good Job" 
          : "Keep practicing"}
        </p>
        <br />
        <br />
        <button onClick={restartQuiz}>Restart Quiz?</button>
      </div>
    )
  }

return (
    <div className='app'>
      <header className='quiz-header'>
        <h1>React Quiz App</h1>
        <p className='subtitle'>Test your React Knowledge</p>
      </header>
     
      <div className='quiz-container'>
        <div className='quiz-info'>
          <h3 className='progress'>
          Question {currentQuestion+1} of {questions.length}
         </h3>
        </div>
      <span className='timer'>
        Timer: {timeLeft}s
      </span>

      <div className='progress-bar'>
        <div className='progress-fill' style={{width: `${progress}%`}}>
        </div>
      </div>

        <QuestionCard 
        key={question.id}
        question={question.question}
        options={question.options}
        questionNumber={currentQuestion+1}
        correctAnswer={question.correctAnswer}
        onCorrectAnswer={handleCorrectAnswer}
        onAnswerSelected={()=>setAnswered(true)}
        />
      <button className='next-button' onClick={handleNextQuestion} disabled={!answered}>
          Next Question
        </button>

        <h2 className='score'>
          Your Score: {score} / {questions.length}
        </h2>
      </div>
    </div>
  )
    }
  
  

export default App
