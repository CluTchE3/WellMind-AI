import React, { useState } from 'react';

// WHO-5 Form Component
const Form6 = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const questions = [
    "I have felt cheerful and in good spirits",
    "I have felt calm and relaxed",
    "I have felt active and vigorous",
    "I woke up feeling fresh and rested",
    "My daily life has been filled with things that interest me"
  ];

  const options = [
    { value: 0, label: "At no time" },
    { value: 1, label: "Some of the time" },
    { value: 2, label: "Less than half of the time" },
    { value: 3, label: "More than half of the time" },
    { value: 4, label: "Most of the time" },
    { value: 5, label: "All of the time" }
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

    const rawScore = Object.values(answers).reduce((sum, value) => sum + value, 0);
    const percentageScore = (rawScore * 4); // Multiply by 4 to get percentage (0-100)
    setScore(percentageScore);
    setIsSubmitted(true);
  };

  const getWellbeingLevel = (score) => {
    if (score <= 28) return "You may be at risk of depression and should consult with a healthcare provider";
    if (score <= 50) return "Your wellbeing is below average. Consider making lifestyle changes";
    if (score <= 75) return "Your wellbeing is average";
    return "Your wellbeing is above average";
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        WHO-5 (World Health Organization Well-Being Index)
      </h2>
      
      <p className="mb-4 text-gray-600">
        Please indicate for each of the following five statements which is closest to how you have been feeling over the last two weeks.
      </p>

      <div className="space-y-6">
        {questions.map((question, index) => (
          <div key={index} className="p-4 bg-gray-50 rounded-md">
            <p className="mb-3 font-medium text-gray-700">{index + 1}. {question}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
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
            <p className="text-lg font-semibold text-blue-800">Your WHO-5 Wellbeing Score: {score}%</p>
            <p className="mt-2 text-blue-600">{getWellbeingLevel(score)}</p>
            <p className="mt-2 text-sm text-gray-600">
              The WHO-5 score ranges from 0 to 100, where 0 represents the worst possible and 100 represents the best possible quality of life.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Form6;
