import React from "react";

interface QuizCardProps {
  question: string;
  options: string[];
  handleAnswer: (option: string) => void;
}

const QuizCard: React.FC<QuizCardProps> = ({ question, options, handleAnswer }) => {
  return (
    <div className="bg-[#4b1230] p-6 rounded-xl shadow-xl text-center w-full max-w-md">
      <h3 className="text-xl font-semibold mb-6 text-[#F9E795]">{question}</h3>
      <div className="grid gap-3">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(option)}
            className="w-full py-2 rounded-lg bg-[#1e3a8a] hover:bg-[#2563eb] text-white transition-all duration-200 font-medium shadow-md"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizCard;