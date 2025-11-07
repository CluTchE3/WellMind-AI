import React, { useState } from 'react';

// DASS-21 Form Component
const Form5 = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const questions = [
    "I found it hard to wind down",
    "I was aware of dryness of my mouth",
    "I couldn't seem to experience any positive feeling at all",
    "I experienced breathing difficulty",
    "I found it difficult to work up the initiative to do things",
    "I tended to over-react to situations",
    "I experienced trembling (e.g., in the hands)",
    "I felt that I was using a lot of nervous energy",
    "I was worried about situations in which I might panic",
    "I felt that I had nothing to look forward to",
    "I found myself getting agitated",
    "I found it difficult to relax",
    "I felt down-hearted and blue",
    "I was intolerant of anything that kept me from getting on",
    "I felt I was close to panic",
    "I was unable to become enthusiastic about anything",
    "I felt I wasn't worth much as a person",
    "I felt that I was rather touchy",
    "I felt changes in my heart rate without physical exertion",
    "I felt scared without any good reason",
    "I felt that life was meaningless"
  ];

  const options = [
    { value: 0, label: "Did not apply to me at all" },
    { value: 1, label: "Applied to me to some degree" },
    { value: 2, label: "Applied to me to a considerable degree" },
    { value: 3, label: "Applied to me very much" }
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

    const scores = {
      depression: 0,
      anxiety: 0,
      stress: 0
    };

    // Depression questions: 3, 5, 10, 13, 16, 17, 21
    const depressionIndices = [2, 4, 9, 12, 15, 16, 20];
    // Anxiety questions: 2, 4, 7, 9, 15, 19, 20
    const anxietyIndices = [1, 3, 6, 8, 14, 18, 19];
    // Stress questions: 1, 6, 8, 11, 12, 14, 18
    const stressIndices = [0, 5, 7, 10, 11, 13, 17];

    depressionIndices.forEach(index => {
      scores.depression += answers[index] || 0;
    });
    anxietyIndices.forEach(index => {
      scores.anxiety += answers[index] || 0;
    });
    stressIndices.forEach(index => {
      scores.stress += answers[index] || 0;
    });

    // Multiply by 2 to get the final score (as DASS-21 is shortened version of DASS-42)
    scores.depression *= 2;
    scores.anxiety *= 2;
    scores.stress *= 2;

    setScore(scores);
    setIsSubmitted(true);
  };

  const getSeverityLevel = (score, type) => {
    if (type === 'depression') {
      if (score <= 9) return "Normal";
      if (score <= 13) return "Mild";
      if (score <= 20) return "Moderate";
      if (score <= 27) return "Severe";
      return "Extremely Severe";
    } else if (type === 'anxiety') {
      if (score <= 7) return "Normal";
      if (score <= 9) return "Mild";
      if (score <= 14) return "Moderate";
      if (score <= 19) return "Severe";
      return "Extremely Severe";
    } else { // stress
      if (score <= 14) return "Normal";
      if (score <= 18) return "Mild";
      if (score <= 25) return "Moderate";
      if (score <= 33) return "Severe";
      return "Extremely Severe";
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        DASS-21 (Depression, Anxiety and Stress Scale)
      </h2>
      
      <p className="mb-4 text-gray-600">
        Please read each statement and select a number 0, 1, 2 or 3 which indicates how much the statement applied to you over the past week.
      </p>

      <div className="space-y-6">
        {questions.map((question, index) => (
          <div key={index} className="p-4 bg-gray-50 rounded-md">
            <p className="mb-3 font-medium text-gray-700">{index + 1}. {question}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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

        {isSubmitted && score && (
          <div className="mt-6 p-4 bg-blue-50 rounded-lg text-center w-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-3 bg-white rounded shadow">
                <p className="text-lg font-semibold text-blue-800">Depression: {score.depression}</p>
                <p className="mt-1 text-blue-600">{getSeverityLevel(score.depression, 'depression')}</p>
              </div>
              <div className="p-3 bg-white rounded shadow">
                <p className="text-lg font-semibold text-blue-800">Anxiety: {score.anxiety}</p>
                <p className="mt-1 text-blue-600">{getSeverityLevel(score.anxiety, 'anxiety')}</p>
              </div>
              <div className="p-3 bg-white rounded shadow">
                <p className="text-lg font-semibold text-blue-800">Stress: {score.stress}</p>
                <p className="mt-1 text-blue-600">{getSeverityLevel(score.stress, 'stress')}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Form5;
