import React, { useState } from 'react';

// HAM-A Form Component
const Form4 = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const questions = [
    {
      title: "Anxious Mood",
      descriptors: "Worries, anticipation of the worst, fearful anticipation, irritability"
    },
    {
      title: "Tension",
      descriptors: "Feelings of tension, fatigability, startle response, moved to tears easily, trembling, feelings of restlessness, inability to relax"
    },
    {
      title: "Fears",
      descriptors: "Of dark, of strangers, of being left alone, of animals, of traffic, of crowds"
    },
    {
      title: "Insomnia",
      descriptors: "Difficulty falling asleep, broken sleep, unsatisfying sleep and fatigue on waking, dreams, nightmares, night terrors"
    },
    {
      title: "Intellectual",
      descriptors: "Difficulty in concentration, poor memory"
    },
    {
      title: "Depressed Mood",
      descriptors: "Loss of interest, lack of pleasure in hobbies, depression, early waking, diurnal swing"
    },
    {
      title: "Somatic (Muscular)",
      descriptors: "Pains and aches, twitching, stiffness, myoclonic jerks, grinding of teeth, unsteady voice, increased muscular tone"
    },
    {
      title: "Somatic (Sensory)",
      descriptors: "Tinnitus, blurring of vision, hot and cold flushes, feelings of weakness, pricking sensation"
    }
  ];

  const severityOptions = [
    { value: 0, label: "Not present" },
    { value: 1, label: "Mild" },
    { value: 2, label: "Moderate" },
    { value: 3, label: "Severe" },
    { value: 4, label: "Very severe" }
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

  const getAnxietyLevel = (score) => {
    if (score <= 17) return "Mild anxiety severity";
    if (score <= 24) return "Moderate anxiety severity";
    if (score <= 30) return "Severe anxiety severity";
    return "Very severe anxiety severity";
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        HAM-A (Hamilton Anxiety Rating Scale)
      </h2>
      
      <p className="mb-4 text-gray-600">
        For each item below, please indicate the severity of the patient's symptoms over the past week.
      </p>

      <div className="space-y-8">
        {questions.map((question, index) => (
          <div key={index} className="p-4 bg-gray-50 rounded-md">
            <p className="mb-2 font-semibold text-gray-700">{index + 1}. {question.title}</p>
            <p className="mb-3 text-sm text-gray-600 italic">{question.descriptors}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {severityOptions.map((option) => (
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
            <p className="text-lg font-semibold text-blue-800">Your HAM-A Score: {score}</p>
            <p className="mt-2 text-blue-600">{getAnxietyLevel(score)}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Form4;
