import React, { useState, useRef } from 'react'
import './Quiz.css'
import { data } from '../assets/data';

function Quiz() {
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(data[0]);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);  // ✅ to track end of quiz

  let Option1 = useRef(null);
  let Option2 = useRef(null);
  let Option3 = useRef(null);
  let Option4 = useRef(null);
  let option_array = [Option1, Option2, Option3, Option4];

  const checkAns = (ele, ans) => {
    if (!lock) {
      if (question.ans === ans) {
        ele.target.classList.add("correct");
        setLock(true);
        setScore(prev => prev + 1);
      } else {
        ele.target.classList.add("wrong");
        setLock(true);
        option_array[question.ans - 1].current.classList.add("correct");
      }
    }
  };

  const next = () => {
    if (lock) {
      if (index + 1 < data.length) {
        setIndex(prevIndex => {
          const newIndex = prevIndex + 1;
          setQuestion(data[newIndex]);
          return newIndex;
        });
        setLock(false);

        option_array.forEach(option => {
          option.current.classList.remove("wrong");
          option.current.classList.remove("correct");
        });
      } else {
        // ✅ last question reached → show result
        setResult(true);
      }
    }
  };

  const resetQuiz = () => {
    setIndex(0);
    setQuestion(data[0]);
    setScore(0);
    setLock(false);
    setResult(false);
    option_array.forEach(option => {
      option.current.classList.remove("wrong");
      option.current.classList.remove("correct");
    });
  };

  return (
    <div className='container'>
      <h1>Quiz App</h1>
      <hr />

      {result ? (
        <div className='result'>
          <h2>Quiz Completed 🎉</h2>
          <p>Your Score: {score} / {data.length}</p>
          <button onClick={resetQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <>
          <h2>{index + 1}. {question.question}</h2>
          <ul>
            <li ref={Option1} onClick={(ele) => checkAns(ele, 1)}>{question.option1}</li>
            <li ref={Option2} onClick={(ele) => checkAns(ele, 2)}>{question.option2}</li>
            <li ref={Option3} onClick={(ele) => checkAns(ele, 3)}>{question.option3}</li>
            <li ref={Option4} onClick={(ele) => checkAns(ele, 4)}>{question.option4}</li>
          </ul>
          <button onClick={next}>Next</button>
          <div className='index'>{index + 1} of {data.length} questions</div>
          <div className='score'>Score: {score}</div>
        </>
      )}
    </div>
  );
}

export default Quiz;
