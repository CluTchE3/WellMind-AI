import React, { useState } from 'react';

// PSS-10 Form Component
const Form7 = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const questions = [
    "Been upset because of something that happened unexpectedly?",
    "Felt that you were unable to control the important things in your life?",
    "Felt nervous and stressed?",
    "Felt confident about your ability to handle your personal problems?",
    "Felt that things were going your way?",
    "Found that you could not cope with all the things that you had to do?",
    "Been able to control irritations in your life?",
    "Felt that you were on top of things?",
    "Been angered because of things that were outside of your control?",
    "Felt difficulties were piling up so high that you could not overcome them?"
  ];

  // Questions 4, 5, 7, and 8 are positively stated items and are scored in reverse
  const positiveItems = [3, 4, 6, 7];

  const options = [
    { value: 0, label: "Never" },
    { value: 1, label: "Almost Never" },
    { value: 2, label: "Sometimes" },
    { value: 3, label: "Fairly Often" },
    { value: 4, label: "Very Often" }
  ];

  const handleOptionChange = (questionIndex, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionIndex]: value
    }));
  };

  const calculateScore = () => {
    if (Object.keys(answers).length < questions.length) {
      alert("Please answer all questions");
      return;
    }

    let totalScore = 0;
    Object.entries(answers).forEach(([index, value]) => {
      // Reverse scoring for positive items
      if (positiveItems.includes(Number(index))) {
        totalScore += 4 - value;
      } else {
        totalScore += value;
      }
    });

    setScore(totalScore);
    setIsSubmitted(true);
  };

  const getStressLevel = (score) => {
    if (score <= 13) return "Low stress";
    if (score <= 26) return "Moderate stress";
    return "High perceived stress";
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        PSS-10 (Perceived Stress Scale)
      </h2>
      
      <p className="mb-4 text-gray-600">
        In the last month, how often have you...
      </p>

      <div className="space-y-6">
        {questions.map((question, index) => (
          <div key={index} className="p-4 bg-gray-50 rounded-md">
            <p className="mb-3 font-medium text-gray-700">{index + 1}. {question}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {options.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center space-x-2 cursor-pointer hover:bg-gray-100 p-2 rounded"
                >
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={option.value}
                    checked={answers[index] === option.value}
                    onChange={() => handleOptionChange(index, option.value)}
                    className="form-radio text-blue-600"
                  />
                  <span className="text-sm text-gray-700">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center">
        <button
          onClick={calculateScore}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Calculate Score
        </button>

        {isSubmitted && score !== null && (
          <div className="mt-6 p-4 bg-blue-50 rounded-lg text-center">
            <p className="text-lg font-semibold text-blue-800">Your PSS-10 Score: {score}</p>
            <p className="mt-2 text-blue-600">{getStressLevel(score)}</p>
            <p className="mt-2 text-sm text-gray-600">
              PSS-10 scores range from 0-40, with higher scores indicating higher perceived stress.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Form7;
