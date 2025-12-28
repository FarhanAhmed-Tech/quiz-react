import { useState } from "react";
import QuizCard from "./components/QuizCard";
import ResultScreen from "./components/ResultScreen";
import questions from "./data/questions"

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option: string) => {
    if (option === questions[currentIndex].correct) {
      setScore(score + 1);
    }

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#7A2048] flex items-center justify-center">
      {showResult ? (
        <ResultScreen score={score} total={questions.length} onRestart={function (): void {
                  throw new Error("Function not implemented.");
              } } onHome={function (): void {
                  throw new Error("Function not implemented.");
              } } />
      ) : (
        <QuizCard
          question={questions[currentIndex].question}
          options={questions[currentIndex].options}
          handleAnswer={handleAnswer}
        />
      )}
    </div>
  );
}
