import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Form1 from './components/Form1';
import Form2 from './components/Form2';
import Form3 from './components/Form3';
import Form4 from './components/Form4';
import Form5 from './components/Form5';
import Form6 from './components/Form6';
import Form7 from './components/Form7';
import Form8 from './components/Form8';
import {ToastContainer,toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [selectedForm, setSelectedForm] = useState(null);

  const assessmentScales = [
    { id: 1, name: 'PHQ-9', description: 'Patient Health Questionnaire-9', component: Form1 },
    { id: 2, name: 'BDI-II', description: 'Beck Depression Inventory-II', component: Form2 },
    { id: 3, name: 'GAD-7', description: 'Generalized Anxiety Disorder-7', component: Form3 },
    { id: 4, name: 'HAM-A', description: 'Hamilton Anxiety Rating Scale', component: Form4 },
    { id: 5, name: 'DASS-21', description: 'Depression, Anxiety, Stress Scale', component: Form5 },
    { id: 6, name: 'WHO-5', description: 'WHO Well-Being Index', component: Form6 },
    { id: 7, name: 'PSS-10', description: 'Perceived Stress Scale', component: Form7 },
    { id: 8, name: 'IPIP-50', description: 'International Personality Item Pool-50', component: Form8 }
  ];

  return (
    <div className='mx-4 sm:mx-[10%]'>
      <ToastContainer/>
      <Navbar/>
      
      <div className="min-h-screen py-8">
        {!selectedForm ? (
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
              Psychological Assessment Scales
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {assessmentScales.map((scale) => (
                <div
                  key={scale.id}
                  className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setSelectedForm(scale.id)}
                >
                  <h2 className="text-xl font-semibold text-blue-600">{scale.name}</h2>
                  <p className="text-gray-600 mt-2">{scale.description}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <button
              onClick={() => setSelectedForm(null)}
              className="mb-6 px-4 py-2 text-blue-600 hover:text-blue-800 flex items-center"
            >
              <span className="mr-2">←</span> Back to Assessment List
            </button>
            {React.createElement(assessmentScales.find(scale => scale.id === selectedForm).component)}
          </div>
        )}
      </div>

      <Footer/>
    </div>
  );
}

export default App;
