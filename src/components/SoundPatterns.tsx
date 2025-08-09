import React from 'react';
import { Volume2, Mic } from 'lucide-react';

interface SoundPattern {
  sound: string;
  description: string;
  airflowType: 'nose' | 'mouth' | 'both';
  intensity: number;
  example: string;
}

interface SoundPatternsProps {
  onPatternSelect: (pattern: SoundPattern) => void;
  selectedPattern: SoundPattern | null;
}

const soundPatterns: SoundPattern[] = [
  {
    sound: '/p/',
    description: 'Voiceless bilabial plosive',
    airflowType: 'mouth',
    intensity: 8,
    example: 'pat, cup, happy'
  },
  {
    sound: '/b/',
    description: 'Voiced bilabial plosive',
    airflowType: 'mouth',
    intensity: 6,
    example: 'bat, cab, baby'
  },
  {
    sound: '/m/',
    description: 'Bilabial nasal',
    airflowType: 'nose',
    intensity: 4,
    example: 'mat, ham, mama'
  },
  {
    sound: '/n/',
    description: 'Alveolar nasal',
    airflowType: 'nose',
    intensity: 4,
    example: 'net, can, nana'
  },
  {
    sound: '/f/',
    description: 'Voiceless labiodental fricative',
    airflowType: 'mouth',
    intensity: 7,
    example: 'fat, cuff, coffee'
  },
  {
    sound: '/s/',
    description: 'Voiceless alveolar fricative',
    airflowType: 'mouth',
    intensity: 9,
    example: 'sat, pass, sister'
  },
  {
    sound: '/h/',
    description: 'Voiceless glottal fricative',
    airflowType: 'mouth',
    intensity: 5,
    example: 'hat, behind, hello'
  },
  {
    sound: '/ŋ/',
    description: 'Velar nasal (ng sound)',
    airflowType: 'nose',
    intensity: 3,
    example: 'sing, ring, finger'
  }
];

const SoundPatterns: React.FC<SoundPatternsProps> = ({
  onPatternSelect,
  selectedPattern
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
        <Volume2 className="w-5 h-5 mr-2 text-purple-600" />
        Speech Sound Patterns
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {soundPatterns.map((pattern, index) => (
          <button
            key={index}
            onClick={() => onPatternSelect(pattern)}
            className={`text-left p-4 rounded-lg border-2 transition-all hover:shadow-md ${
              selectedPattern?.sound === pattern.sound
                ? 'border-purple-500 bg-purple-50'
                : 'border-gray-200 hover:border-purple-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xl font-bold text-purple-600">
                {pattern.sound}
              </span>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  pattern.airflowType === 'nose' 
                    ? 'bg-blue-100 text-blue-800'
                    : pattern.airflowType === 'mouth'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-orange-100 text-orange-800'
                }`}>
                  {pattern.airflowType === 'nose' ? 'Nasal' : 
                   pattern.airflowType === 'mouth' ? 'Oral' : 'Both'}
                </span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-1 h-3 mx-px rounded ${
                        i < Math.ceil(pattern.intensity / 2)
                          ? 'bg-purple-400'
                          : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-1">{pattern.description}</p>
            <p className="text-xs text-gray-500">
              <span className="font-medium">Examples:</span> {pattern.example}
            </p>
          </button>
        ))}
      </div>
      
      {selectedPattern && (
        <div className="mt-4 p-4 bg-purple-50 rounded-lg">
          <h4 className="font-medium text-purple-900 mb-2">
            Selected: {selectedPattern.sound}
          </h4>
          <p className="text-sm text-purple-800">
            This sound uses <strong>{selectedPattern.airflowType}</strong> airflow 
            with <strong>intensity level {selectedPattern.intensity}</strong>. 
            Practice with the visualization above to see the airflow pattern.
          </p>
        </div>
      )}
    </div>
  );
};

export default SoundPatterns;