import React, { useState } from 'react';

// IPIP-50 Form Component
const Form8 = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sample of IPIP-50 questions (10 questions per trait)
  const questions = [
    // Extraversion (E)
    { text: "Am the life of the party", trait: "E", reversed: false },
    { text: "Feel comfortable around people", trait: "E", reversed: false },
    { text: "Keep in the background", trait: "E", reversed: true },
    { text: "Start conversations", trait: "E", reversed: false },
    { text: "Don't like to draw attention to myself", trait: "E", reversed: true },
    
    // Agreeableness (A)
    { text: "Feel others' emotions", trait: "A", reversed: false },
    { text: "Am interested in people", trait: "A", reversed: false },
    { text: "Insult people", trait: "A", reversed: true },
    { text: "Sympathize with others' feelings", trait: "A", reversed: false },
    { text: "Am not interested in other people's problems", trait: "A", reversed: true },
    
    // Conscientiousness (C)
    { text: "Am always prepared", trait: "C", reversed: false },
    { text: "Leave my belongings around", trait: "C", reversed: true },
    { text: "Pay attention to details", trait: "C", reversed: false },
    { text: "Make a mess of things", trait: "C", reversed: true },
    { text: "Get chores done right away", trait: "C", reversed: false },
    
    // Neuroticism (N)
    { text: "Get stressed out easily", trait: "N", reversed: false },
    { text: "Am relaxed most of the time", trait: "N", reversed: true },
    { text: "Worry about things", trait: "N", reversed: false },
    { text: "Seldom feel blue", trait: "N", reversed: true },
    { text: "Am easily disturbed", trait: "N", reversed: false },
    
    // Openness (O)
    { text: "Have a rich vocabulary", trait: "O", reversed: false },
    { text: "Have difficulty understanding abstract ideas", trait: "O", reversed: true },
    { text: "Have a vivid imagination", trait: "O", reversed: false },
    { text: "Am not interested in abstract ideas", trait: "O", reversed: true },
    { text: "Have excellent ideas", trait: "O", reversed: false }
  ];

  const options = [
    { value: 1, label: "Very Inaccurate" },
    { value: 2, label: "Moderately Inaccurate" },
    { value: 3, label: "Neither Accurate nor Inaccurate" },
    { value: 4, label: "Moderately Accurate" },
    { value: 5, label: "Very Accurate" }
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
      E: 0, // Extraversion
      A: 0, // Agreeableness
      C: 0, // Conscientiousness
      N: 0, // Neuroticism
      O: 0  // Openness
    };

    questions.forEach((question, index) => {
      let value = answers[index];
      if (question.reversed) {
        value = 6 - value; // Reverse scoring (1 becomes 5, 2 becomes 4, etc.)
      }
      scores[question.trait] += value;
    });

    // Convert raw scores to percentages
    Object.keys(scores).forEach(trait => {
      // Assuming 5 questions per trait in our sample (normally 10 in full IPIP-50)
      scores[trait] = (scores[trait] / 25) * 100;
    });

    setScore(scores);
    setIsSubmitted(true);
  };

  const getTraitDescription = (trait, score) => {
    const descriptions = {
      E: score > 50 ? "You tend to be outgoing and energized by social interactions" : "You tend to be more reserved and prefer solitary activities",
      A: score > 50 ? "You tend to be compassionate and cooperative" : "You tend to be more analytical and independent",
      C: score > 50 ? "You tend to be organized and goal-directed" : "You tend to be more flexible and spontaneous",
      N: score > 50 ? "You tend to be more sensitive to stress and emotions" : "You tend to be more emotionally stable and resilient",
      O: score > 50 ? "You tend to be curious and creative" : "You tend to be more conventional and practical"
    };
    return descriptions[trait];
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        IPIP-50 (International Personality Item Pool-50)
      </h2>
      
      <p className="mb-4 text-gray-600">
        Describe yourself as you generally are now, not as you wish to be in the future.
        Describe yourself as you honestly see yourself, in relation to other people you know of the same sex as you are, and roughly your same age.
      </p>

      <div className="space-y-6">
        {questions.map((question, index) => (
          <div key={index} className="p-4 bg-gray-50 rounded-md">
            <p className="mb-3 font-medium text-gray-700">{index + 1}. {question.text}</p>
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

        {isSubmitted && score && (
          <div className="mt-6 p-4 bg-blue-50 rounded-lg text-center w-full">
            <h3 className="text-xl font-semibold mb-4">Your Personality Profile</h3>
            <div className="space-y-4">
              {Object.entries(score).map(([trait, value]) => (
                <div key={trait} className="p-3 bg-white rounded shadow">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-gray-700">
                      {trait === 'E' ? 'Extraversion' :
                       trait === 'A' ? 'Agreeableness' :
                       trait === 'C' ? 'Conscientiousness' :
                       trait === 'N' ? 'Neuroticism' :
                       'Openness'}
                    </span>
                    <span className="text-blue-600">{Math.round(value)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className="bg-blue-600 h-2.5 rounded-full"
                      style={{ width: `${value}%` }}
                    ></div>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">
                    {getTraitDescription(trait, value)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Form8;
