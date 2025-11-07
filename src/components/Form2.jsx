import React, { useState } from 'react';

// BDI-II Form Component
const Form2 = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const questions = [
    {
      title: "Sadness",
      options: [
        { value: 0, text: "I do not feel sad" },
        { value: 1, text: "I feel sad much of the time" },
        { value: 2, text: "I am sad all the time" },
        { value: 3, text: "I am so sad or unhappy that I can't stand it" }
      ]
    },
    {
      title: "Pessimism",
      options: [
        { value: 0, text: "I am not discouraged about my future" },
        { value: 1, text: "I feel more discouraged about my future than I used to" },
        { value: 2, text: "I do not expect things to work out for me" },
        { value: 3, text: "I feel my future is hopeless and will only get worse" }
      ]
    },
    // Adding a few more questions as examples (in practice, BDI-II has 21 items)
    {
      title: "Past Failure",
      options: [
        { value: 0, text: "I do not feel like a failure" },
        { value: 1, text: "I have failed more than I should have" },
        { value: 2, text: "As I look back, I see a lot of failures" },
        { value: 3, text: "I feel I am a total failure as a person" }
      ]
    },
    {
      title: "Loss of Pleasure",
      options: [
        { value: 0, text: "I get as much pleasure as I ever did from the things I enjoy" },
        { value: 1, text: "I don't enjoy things as much as I used to" },
        { value: 2, text: "I get very little pleasure from the things I used to enjoy" },
        { value: 3, text: "I can't get any pleasure from the things I used to enjoy" }
      ]
    },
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

    const totalScore = Object.values(answers).reduce((sum, value) => sum + value, 0);
    setScore(totalScore);
    setIsSubmitted(true);
  };

  const getDepressionLevel = (score) => {
    if (score <= 13) return "Minimal depression";
    if (score <= 19) return "Mild depression";
    if (score <= 28) return "Moderate depression";
    return "Severe depression";
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        BDI-II (Beck Depression Inventory-II)
      </h2>
      
      <p className="mb-4 text-gray-600">
        Please choose the statement that best describes how you have been feeling over the past two weeks.
      </p>

      <div className="space-y-8">
        {questions.map((question, index) => (
          <div key={index} className="p-4 bg-gray-50 rounded-md">
            <p className="mb-3 font-semibold text-gray-700">{index + 1}. {question.title}</p>
            <div className="space-y-2">
              {question.options.map((option) => (
                <label
                  key={option.value}
                  className="flex items-start space-x-3 cursor-pointer hover:bg-gray-100 p-3 rounded"
                >
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={option.value}
                    checked={answers[index] === option.value}
                    onChange={() => handleOptionChange(index, option.value)}
                    className="form-radio mt-1 text-blue-600"
                  />
                  <span className="text-sm text-gray-700">{option.text}</span>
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
            <p className="text-lg font-semibold text-blue-800">Your BDI-II Score: {score}</p>
            <p className="mt-2 text-blue-600">{getDepressionLevel(score)}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Form2;
