import React, { useState } from 'react';
import { Stethoscope, BookOpen, Users } from 'lucide-react';
import AirflowVisualization from './components/AirflowVisualization';
import SpeechControls from './components/SpeechControls';
import SoundPatterns from './components/SoundPatterns';

interface SoundPattern {
  sound: string;
  description: string;
  airflowType: 'nose' | 'mouth' | 'both';
  intensity: number;
  example: string;
}

function App() {
  const [isActive, setIsActive] = useState(false);
  const [flowType, setFlowType] = useState<'nose' | 'mouth' | 'both'>('mouth');
  const [intensity, setIntensity] = useState(5);
  const [selectedPattern, setSelectedPattern] = useState<SoundPattern | null>(null);

  const handleToggle = () => {
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setFlowType('mouth');
    setIntensity(5);
    setSelectedPattern(null);
  };

  const handlePatternSelect = (pattern: SoundPattern) => {
    setSelectedPattern(pattern);
    setFlowType(pattern.airflowType);
    setIntensity(pattern.intensity);
    setIsActive(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Speech Therapy Airflow Visualizer
                </h1>
                <p className="text-sm text-gray-600">
                  Interactive tool for understanding speech breathing patterns
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center">
                <BookOpen className="w-4 h-4 mr-1" />
                Educational
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-1" />
                Accessible
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Visualization Area */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Airflow Visualization
              </h2>
              <AirflowVisualization
                isActive={isActive}
                flowType={flowType}
                intensity={intensity}
                selectedSound={selectedPattern?.sound}
              />
            </div>

            <SoundPatterns
              onPatternSelect={handlePatternSelect}
              selectedPattern={selectedPattern}
            />
          </div>

          {/* Controls Sidebar */}
          <div className="space-y-6">
            <SpeechControls
              isActive={isActive}
              onToggle={handleToggle}
              onReset={handleReset}
              flowType={flowType}
              onFlowTypeChange={setFlowType}
              intensity={intensity}
              onIntensityChange={setIntensity}
            />

            {/* Information Panel */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                About This Tool
              </h3>
              <div className="space-y-3 text-sm text-gray-600">
                <p>
                  This visualization helps deaf and hard-of-hearing individuals 
                  understand how airflow works in speech production.
                </p>
                <p>
                  <strong>Blue particles</strong> represent air molecules flowing 
                  through the nose and mouth during speech.
                </p>
                <p>
                  Different sounds require different airflow patterns - some use 
                  nasal airflow, others oral airflow, and some use both.
                </p>
                <div className="bg-gray-50 rounded-lg p-3 mt-4">
                  <h4 className="font-medium text-gray-800 mb-2">How to Use:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-xs">
                    <li>Select a speech sound from the patterns below</li>
                    <li>Watch the airflow visualization</li>
                    <li>Adjust intensity to match your breathing</li>
                    <li>Practice the sound while observing the pattern</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;