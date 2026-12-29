import { useState, useEffect } from 'react';
import './App.css'
import QuestionCard from './components/QuestionCard';

function App() {

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [timeLeft, setTimeLeft, ] = useState(15);
  const [quizFinshed, setQuizFinshed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("React");
  const [quizStarted, setQuizStarted] = useState(false);
  const questions = [
{
id: 1,
category: "React",
question: "Which hook is used to manage state?",
options: ["useEffect", "useState", "useRef", "useMemo"],
correctAnswer: "useState"
},
{
id: 2,
category: "React",
question: "What is JSX?",
options: [
"A database",
"A CSS framework",
"A JavaScript syntax extension",
"A programming language"
],
correctAnswer: "A JavaScript syntax extension"
},
{
id: 3,
category: "React",
question: "Which method is used to render lists?",
options: ["filter()", "map()", "find()", "reduce()"],
correctAnswer: "map()"
},
{
id: 4,
category: "JavaScript",
question: "Which keyword declares a variable?",
options: ["var", "int", "string", "define"],
correctAnswer: "var"
},
{
id: 5,
category: "JavaScript",
question: "Which method adds an item to an array?",
options: ["pop()", "push()", "shift()", "slice()"],
correctAnswer: "push()"
},
{
id: 6,
category: "JavaScript",
question: "Which symbol is used for strict equality?",
options: ["=", "==", "===", "!="],
correctAnswer: "==="
},
{
id: 7,
category: "HTML",
question: "What does HTML stand for?",
options: [
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Transfer Markup Language",
"Home Tool Markup Language"
],
correctAnswer: "Hyper Text Markup Language"
},
{
id: 8,
category: "HTML",
question: "Which tag creates a hyperlink?",
options: ["<link>", "<a>", "<href>", "<url>"],
correctAnswer: "<a>"
},
{
id: 9,
category: "CSS",
question: "Which property changes text color?",
options: ["font-size", "background", "color", "text-style"],
correctAnswer: "color"
},
{
id: 10,
category: "CSS",
question: "Which property creates space inside an element?",
options: ["margin", "padding", "border", "display"],
correctAnswer: "padding"
}
];

const cQuestions = questions.filter(
  (question1) => question1.category === selectedCategory
  )
  

const question = cQuestions[currentQuestion]

useEffect(()=>{
  if(!quizStarted || answered || quizFinshed){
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
}, [timeLeft, answered, quizFinshed, quizStarted])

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
  function handleCatagroySelect(category){
    setSelectedCategory(category)
  }
  function startQuiz(){
    setCurrentQuestion(0)
    setScore(0)
    setAnswered(false)
    setTimeLeft(15)
    setQuizFinshed(false)
    setQuizStarted(true)
  }

  const progress = ((currentQuestion + (answered ? 1 : 0)) / questions.length)*100

  
  if(!quizStarted){
    return (
      <div className='app'>
        <div className='welcome card'>
           <h1> 
            Welcome to Quiz Master
           </h1>
           <p>Select a category tp test your Knowledge</p>
           <h3>Choose your Category</h3>

           <div className='categories'>
              {["React","Javascript", "HTML", "CSS"].map(
                 (category) => (
                  <button key={category} className={
                    selectedCategory === category
                    ? "category-button active" : "category-button"
                    } onClick={()=> handleCatagroySelect(category)}>{category}</button>
                 )
                 )}
           </div>
           <button className='start-button' onClick={startQuiz}>StartQuiz</button>
        </div>
      </div>
    )
  }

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
        <button onClick={restartQuiz} >Restart Quiz?</button>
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
