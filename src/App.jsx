import React, { useState } from "react";

const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    answer: "Mars",
  },
  {
    question: "Who wrote 'Hamlet'?",
    options: ["Charles Dickens", "William Shakespeare", "Leo Tolstoy", "Mark Twain"],
    answer: "William Shakespeare",
  },
  {
    question: "What is the largest mammal in the world?",
    options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
    answer: "Blue Whale",
  },
  {
    question: "Which gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    answer: "Carbon Dioxide",
  },
 
  {
    question: "Which country is famous for the Great Wall?",
    options: ["Japan", "India", "China", "Thailand"],
    answer: "China",
  },
];


export default function App() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (option) => {
    setSelected(option);
    if (option === questions[current].answer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen  bg-gradient-to-br from-[#00150F] via-[#015b46] to-[#00C5A6] p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 text-center">
        {showScore ? (
          <div>
            <h1 className="text-3xl font-bold mb-4 text-gray-800">Your Score</h1>
            <p className="text-xl mb-6">{score} / {questions.length}</p>
            <button
              onClick={() => {
                setCurrent(0);
                setScore(0);
                setSelected(null);
                setShowScore(false);
              }}
              className="px-6 py-3 bg-custom/90 text-black rounded-lg hover:bg-custom transition"
            >
              Restart Quiz
            </button>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              {questions[current].question}
            </h2>
            <div className="flex flex-col gap-4">
              {questions[current].options.map((option) => {
                const isCorrect = option === questions[current].answer;
                const isSelected = selected === option;
                return (
                  <button
                    key={option}
                    onClick={() => handleAnswer(option)}
                    disabled={selected}
                    className={`px-4 py-3 rounded-lg text-lg font-medium transition-all
                      ${selected
                        ? isCorrect
                          ? "bg-green-500 text-white"
                          : isSelected
                            ? "bg-red-500 text-white"
                            : "bg-gray-200 text-gray-700"
                        : "bg-gray-100 hover:bg-custom/10 text-gray-700"
                      }
                    `}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {selected && (
              <p className="mt-4 text-custom font-medium">
                Correct Answer: {questions[current].answer}
              </p>
            )}
            <button
              onClick={nextQuestion}
              disabled={!selected}
              className={`mt-6 px-6 py-3 rounded-lg font-semibold transition-all 
                ${selected ? "bg-custom/90 hover:bg-custom text-gray-800" : "bg-gray-300 text-gray-500"}
              `}
            >
              {current === questions.length - 1 ? "Finish Quiz" : "Next Question"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
