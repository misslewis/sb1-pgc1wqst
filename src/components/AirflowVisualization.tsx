import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2 } from 'lucide-react';

interface AirflowParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  opacity: number;
  size: number;
}

interface AirflowVisualizationProps {
  isActive: boolean;
  flowType: 'nose' | 'mouth' | 'both';
  intensity: number;
  selectedSound?: string;
}

const AirflowVisualization: React.FC<AirflowVisualizationProps> = ({
  isActive,
  flowType,
  intensity,
  selectedSound
}) => {
  const [particles, setParticles] = useState<AirflowParticle[]>([]);
  const [animationPhase, setAnimationPhase] = useState(0);

  // Animation cycle for mouth and tongue movements
  useEffect(() => {
    if (!isActive) return;
    
    const interval = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 60); // 60 frame cycle
    }, 100);

    return () => clearInterval(interval);
  }, [isActive]);

  // Get mouth and tongue positions based on selected sound
  const getSpeechPositions = (sound: string) => {
    const phase = Math.sin(animationPhase * 0.1) * 0.5 + 0.5; // 0 to 1
    
    switch (sound) {
      case '/p/':
      case '/b/':
        return {
          mouthWidth: 15 + phase * 5, // Lips come together then release
          mouthHeight: 4 + phase * 8,
          tongueX: 200,
          tongueY: 220 - phase * 10,
          tongueWidth: 30,
          tongueHeight: 8
        };
      case '/m/':
        return {
          mouthWidth: 12, // Lips closed
          mouthHeight: 3,
          tongueX: 200,
          tongueY: 220,
          tongueWidth: 35,
          tongueHeight: 10
        };
      case '/f/':
        return {
          mouthWidth: 20 + phase * 5,
          mouthHeight: 8 + phase * 4,
          tongueX: 200,
          tongueY: 225 - phase * 5, // Tongue slightly raised
          tongueWidth: 32,
          tongueHeight: 8
        };
      case '/s/':
        return {
          mouthWidth: 18 + phase * 3,
          mouthHeight: 6 + phase * 2,
          tongueX: 200,
          tongueY: 210 - phase * 8, // Tongue tip up toward alveolar ridge
          tongueWidth: 28,
          tongueHeight: 6
        };
      case '/n/':
        return {
          mouthWidth: 16,
          mouthHeight: 6,
          tongueX: 200,
          tongueY: 205 - phase * 5, // Tongue tip touches alveolar ridge
          tongueWidth: 30,
          tongueHeight: 8
        };
      case '/h/':
        return {
          mouthWidth: 25 + phase * 10, // More open
          mouthHeight: 12 + phase * 6,
          tongueX: 200,
          tongueY: 230 - phase * 5,
          tongueWidth: 35,
          tongueHeight: 10
        };
      case '/ŋ/':
        return {
          mouthWidth: 18,
          mouthHeight: 8,
          tongueX: 200,
          tongueY: 215 - phase * 8, // Back of tongue raised
          tongueWidth: 32,
          tongueHeight: 12
        };
      default:
        return {
          mouthWidth: 20,
          mouthHeight: 8,
          tongueX: 200,
          tongueY: 220,
          tongueWidth: 30,
          tongueHeight: 8
        };
    }
  };

  const speechPositions = selectedSound ? getSpeechPositions(selectedSound) : {
    mouthWidth: 20,
    mouthHeight: 8,
    tongueX: 200,
    tongueY: 220,
    tongueWidth: 30,
    tongueHeight: 8
  };

  useEffect(() => {
    if (!isActive) {
      setParticles([]);
      return;
    }

    const interval = setInterval(() => {
      setParticles(prevParticles => {
        // Remove old particles
        const filteredParticles = prevParticles.filter(p => p.opacity > 0);
        
        // Add new particles
        const newParticles: AirflowParticle[] = [];
        const particleCount = Math.floor(intensity * 3);
        
        for (let i = 0; i < particleCount; i++) {
          if (flowType === 'nose' || flowType === 'both') {
            // Nose particles
            newParticles.push({
              id: Date.now() + Math.random(),
              x: 200 + Math.random() * 20 - 10, // Nose area
              y: 120 + Math.random() * 10 - 5,
              vx: (Math.random() - 0.5) * 2,
              vy: -2 - Math.random() * 2,
              opacity: 1,
              size: 2 + Math.random() * 2
            });
          }
          
          if (flowType === 'mouth' || flowType === 'both') {
            // Mouth particles
            newParticles.push({
              id: Date.now() + Math.random() + 1000,
              x: 200 + Math.random() * 40 - 20, // Mouth area
              y: 180 + Math.random() * 10 - 5,
              vx: (Math.random() - 0.5) * 3,
              vy: -1 - Math.random() * 3,
              opacity: 1,
              size: 3 + Math.random() * 3
            });
          }
        }
        
        // Update existing particles
        const updatedParticles = filteredParticles.map(particle => ({
          ...particle,
          x: particle.x + particle.vx,
          y: particle.y + particle.vy,
          opacity: particle.opacity - 0.02,
          vy: particle.vy - 0.1 // Gravity effect
        }));
        
        return [...updatedParticles, ...newParticles];
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isActive, flowType, intensity]);

  return (
    <div className="relative w-full h-96 bg-gradient-to-b from-blue-50 to-blue-100 rounded-xl overflow-hidden border-2 border-blue-200">
      {/* Face outline */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
        {/* Head shape */}
        <ellipse
          cx="200"
          cy="200"
          rx="80"
          ry="100"
          fill="none"
          stroke="#64748b"
          strokeWidth="3"
          className="opacity-60"
        />
        
        {/* Mouth cavity (interior) */}
        <ellipse
          cx="200"
          cy="190"
          rx="35"
          ry="25"
          fill="#fef3c7"
          stroke="#d97706"
          strokeWidth="1"
          className="opacity-80"
        />
        
        {/* Tongue */}
        <ellipse
          cx={speechPositions.tongueX}
          cy={speechPositions.tongueY}
          rx={speechPositions.tongueWidth}
          ry={speechPositions.tongueHeight}
          fill="#ef4444"
          stroke="#dc2626"
          strokeWidth="1"
          className="transition-all duration-200"
        />
        
        {/* Tongue tip detail */}
        <ellipse
          cx={speechPositions.tongueX}
          cy={speechPositions.tongueY - speechPositions.tongueHeight + 3}
          rx="8"
          ry="4"
          fill="#dc2626"
          className="transition-all duration-200"
        />
        
        {/* Nose */}
        <path
          d="M 190 120 Q 200 110 210 120 L 205 140 Q 200 145 195 140 Z"
          fill="none"
          stroke="#64748b"
          strokeWidth="2"
          className="opacity-80"
        />
        
        {/* Nostrils */}
        <circle cx="195" cy="130" r="3" fill="#64748b" className="opacity-60" />
        <circle cx="205" cy="130" r="3" fill="#64748b" className="opacity-60" />
        
        {/* Mouth */}
        <ellipse
          cx="200"
          cy="180"
          rx={speechPositions.mouthWidth}
          ry={speechPositions.mouthHeight}
          fill="#fbbf24"
          stroke="#64748b"
          strokeWidth="2"
          className="opacity-80 transition-all duration-200"
        />
        
        {/* Teeth (upper) */}
        <rect
          x="180"
          y="170"
          width="40"
          height="4"
          rx="2"
          fill="white"
          stroke="#d1d5db"
          strokeWidth="1"
          className="opacity-90"
        />
        
        {/* Teeth (lower) */}
        <rect
          x="180"
          y={185 + speechPositions.mouthHeight}
          width="40"
          height="4"
          rx="2"
          fill="white"
          stroke="#d1d5db"
          strokeWidth="1"
          className="opacity-90 transition-all duration-200"
        />
        
        {/* Eyes */}
        <ellipse cx="180" cy="160" rx="8" ry="5" fill="#64748b" className="opacity-40" />
        <ellipse cx="220" cy="160" rx="8" ry="5" fill="#64748b" className="opacity-40" />
        
        {/* Alveolar ridge (for reference) */}
        <path
          d="M 175 175 Q 200 170 225 175"
          fill="none"
          stroke="#9ca3af"
          strokeWidth="1"
          strokeDasharray="2,2"
          className="opacity-50"
        />
      </svg>
      
      {/* Airflow particles */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
        {particles.map(particle => (
          <circle
            key={particle.id}
            cx={particle.x}
            cy={particle.y}
            r={particle.size}
            fill="#3b82f6"
            opacity={particle.opacity}
            className="animate-pulse"
          />
        ))}
      </svg>
      
      {/* Flow direction indicators */}
      {isActive && (
        <div className="absolute inset-0 pointer-events-none">
          {(flowType === 'nose' || flowType === 'both') && (
            <div className="absolute top-16 left-1/2 transform -translate-x-1/2">
              <div className="flex flex-col items-center text-blue-600">
                <div className="text-xs font-medium mb-1">Nasal Airflow</div>
                <div className="flex space-x-1">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 h-4 bg-blue-400 rounded animate-bounce"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {(flowType === 'mouth' || flowType === 'both') && (
            <div className="absolute top-32 left-1/2 transform -translate-x-1/2">
              <div className="flex flex-col items-center text-blue-600">
                <div className="text-xs font-medium mb-1">Oral Airflow</div>
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 h-6 bg-blue-500 rounded animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* Sound-specific instructions */}
      {selectedSound && isActive && (
        <div className="absolute bottom-4 left-4 right-4 bg-white bg-opacity-90 rounded-lg p-3">
          <div className="text-sm">
            <span className="font-semibold text-purple-600">
              {selectedSound}:
            </span>
            <span className="ml-2 text-gray-700">
              {selectedSound === '/p/' || selectedSound === '/b/' ? 
                'Watch lips come together and release with airflow burst' :
               selectedSound === '/m/' ?
                'Lips closed, air flows through nose' :
               selectedSound === '/f/' ?
                'Lower lip touches upper teeth, air flows through gap' :
               selectedSound === '/s/' ?
                'Tongue tip near roof of mouth, air flows over tongue' :
               selectedSound === '/n/' ?
                'Tongue tip touches roof of mouth, air through nose' :
               selectedSound === '/h/' ?
                'Open mouth, air flows freely from throat' :
               selectedSound === '/ŋ/' ?
                'Back of tongue raised, air through nose' :
                'Observe tongue and mouth position changes'
              }
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AirflowVisualization;