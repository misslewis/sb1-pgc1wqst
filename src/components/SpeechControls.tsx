import React from 'react';
import { Play, Pause, RotateCcw, Volume2, Wind } from 'lucide-react';

interface SpeechControlsProps {
  isActive: boolean;
  onToggle: () => void;
  onReset: () => void;
  flowType: 'nose' | 'mouth' | 'both';
  onFlowTypeChange: (type: 'nose' | 'mouth' | 'both') => void;
  intensity: number;
  onIntensityChange: (intensity: number) => void;
}

const SpeechControls: React.FC<SpeechControlsProps> = ({
  isActive,
  onToggle,
  onReset,
  flowType,
  onFlowTypeChange,
  intensity,
  onIntensityChange
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center">
          <Wind className="w-5 h-5 mr-2 text-blue-600" />
          Airflow Controls
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={onToggle}
            className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
              isActive
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {isActive ? (
              <>
                <Pause className="w-4 h-4 mr-2" />
                Stop
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Start
              </>
            )}
          </button>
          <button
            onClick={onReset}
            className="flex items-center px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Airflow Type
          </label>
          <div className="flex space-x-2">
            {[
              { value: 'nose', label: 'Nasal Only' },
              { value: 'mouth', label: 'Oral Only' },
              { value: 'both', label: 'Both' }
            ].map(option => (
              <button
                key={option.value}
                onClick={() => onFlowTypeChange(option.value as 'nose' | 'mouth' | 'both')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  flowType === option.value
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Airflow Intensity: {intensity}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={intensity}
            onChange={(e) => onIntensityChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Gentle</span>
            <span>Strong</span>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">Speech Therapy Tips</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Watch the airflow patterns to understand breath control</li>
          <li>• Observe how tongue and mouth positions change for each sound</li>
          <li>• Practice different intensities for various sounds</li>
          <li>• Nasal airflow is important for sounds like /m/, /n/, /ng/</li>
          <li>• Oral airflow helps with consonants like /p/, /t/, /k/</li>
          <li>• Notice how lips, tongue, and teeth work together</li>
        </ul>
      </div>
    </div>
  );
};

export default SpeechControls;