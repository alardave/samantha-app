import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Heart, Calendar, Target } from 'lucide-react';
import Button from '../components/Button';
import { GlowPath } from '../types';

const Welcome: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    goals: [] as string[],
    timeCommitment: '',
    glowPath: '' as GlowPath | '',
    cycleLength: 28,
    periodLength: 5
  });

  const glowPaths = [
    { id: 'mental-reset', title: 'Mental Reset', emoji: '🧠', description: 'Clear your mind, reduce stress' },
    { id: 'confidence-build', title: 'Confidence Build', emoji: '✨', description: 'Own your power, speak up' },
    { id: 'body-boost', title: 'Body Boost', emoji: '💪', description: 'Feel strong and energized' },
    { id: 'balance-mood', title: 'Balance Mood', emoji: '🌙', description: 'Find emotional harmony' },
    { id: 'that-girl', title: 'Become That Girl', emoji: '👑', description: 'Level up in all areas' }
  ];

  const handleComplete = () => {
    const userData = {
      ...formData,
      onboardingComplete: true
    };
    localStorage.setItem('lumina-user', JSON.stringify(userData));
    
    // Force a re-render by dispatching a custom event
    window.dispatchEvent(new Event('storage'));
    
    navigate('/dashboard');
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <div className="w-24 h-24 bg-gradient-to-br from-[#FADADD] to-[#DCC6E0] rounded-full flex items-center justify-center mx-auto">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-800">Welcome to Lumina ✨</h1>
              <p className="text-gray-600 text-lg">Your gentle companion for glowing up from the inside out</p>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-semibold text-gray-700">What should we call you? 💕</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Your beautiful name..."
                className="w-full px-4 py-3 rounded-2xl border border-[#FADADD]/30 focus:outline-none focus:border-[#FADADD] focus:ring-2 focus:ring-[#FADADD]/20"
              />
            </div>

            <Button 
              onClick={() => setStep(2)} 
              disabled={!formData.name.trim()}
              className="w-full"
            >
              Continue 💫
            </Button>
          </div>
        );

      case 2:
        return (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <Heart className="w-16 h-16 text-[#FADADD] mx-auto" />
              <h2 className="text-2xl font-bold text-gray-800">Choose Your Glow Path 🌟</h2>
              <p className="text-gray-600">Which journey calls to your heart?</p>
            </div>

            <div className="space-y-3">
              {glowPaths.map((path) => (
                <button
                  key={path.id}
                  onClick={() => setFormData(prev => ({ ...prev, glowPath: path.id as GlowPath }))}
                  className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                    formData.glowPath === path.id
                      ? 'border-[#FADADD] bg-[#FADADD]/10 scale-[1.02]'
                      : 'border-gray-200 hover:border-[#FADADD]/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{path.emoji}</span>
                    <div>
                      <h3 className="font-semibold text-gray-800">{path.title}</h3>
                      <p className="text-sm text-gray-600">{path.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <Button 
              onClick={() => setStep(3)} 
              disabled={!formData.glowPath}
              className="w-full"
            >
              Next Step 🚀
            </Button>
          </div>
        );

      case 3:
        return (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <Calendar className="w-16 h-16 text-[#FADADD] mx-auto" />
              <h2 className="text-2xl font-bold text-gray-800">Gentle Cycle Tracking 🌸</h2>
              <p className="text-gray-600">Help us support you through all phases</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Cycle length (days)</label>
                <input
                  type="number"
                  value={formData.cycleLength}
                  onChange={(e) => setFormData(prev => ({ ...prev, cycleLength: parseInt(e.target.value) || 28 }))}
                  min="21"
                  max="40"
                  className="w-full px-4 py-3 rounded-2xl border border-[#FADADD]/30 focus:outline-none focus:border-[#FADADD] focus:ring-2 focus:ring-[#FADADD]/20"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Period length (days)</label>
                <input
                  type="number"
                  value={formData.periodLength}
                  onChange={(e) => setFormData(prev => ({ ...prev, periodLength: parseInt(e.target.value) || 5 }))}
                  min="3"
                  max="8"
                  className="w-full px-4 py-3 rounded-2xl border border-[#FADADD]/30 focus:outline-none focus:border-[#FADADD] focus:ring-2 focus:ring-[#FADADD]/20"
                />
              </div>
            </div>

            <Button onClick={handleComplete} className="w-full">
              Start My Glow Journey ✨
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9F4] to-[#FADADD]/20 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-[#FADADD]/20">
          {renderStep()}
        </div>
        
        {/* Progress dots */}
        <div className="flex justify-center mt-6 space-x-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-all ${
                i === step ? 'bg-[#FADADD] scale-125' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Welcome;