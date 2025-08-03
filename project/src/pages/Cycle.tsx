import React, { useState } from 'react';
import Layout from '../components/Layout';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import { Calendar, Heart, Moon, Sun, Droplets, TrendingUp } from 'lucide-react';

const Cycle: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [currentMood, setCurrentMood] = useState<string>('');
  const [symptoms, setSymptoms] = useState<string[]>([]);

  const moods = [
    { emoji: '😊', label: 'Amazing', value: 'amazing' },
    { emoji: '🙂', label: 'Good', value: 'good' },
    { emoji: '😐', label: 'Okay', value: 'okay' },
    { emoji: '😔', label: 'Low', value: 'low' },
    { emoji: '😢', label: 'Tough', value: 'tough' }
  ];

  const commonSymptoms = [
    'Cramps', 'Bloating', 'Headache', 'Fatigue', 'Mood swings', 
    'Breast tenderness', 'Acne', 'Food cravings', 'Back pain'
  ];

  const toggleSymptom = (symptom: string) => {
    setSymptoms(prev => 
      prev.includes(symptom) 
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  // Mock cycle data
  const cycleInfo = {
    currentPhase: 'Luteal Phase',
    daysUntilPeriod: 7,
    cycleDay: 21,
    totalCycleLength: 28
  };

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'Menstrual': return 'from-[#FFABAB] to-[#FADADD]';
      case 'Follicular': return 'from-[#FFF9F4] to-[#DCC6E0]';
      case 'Ovulation': return 'from-[#DCC6E0] to-[#FADADD]';
      case 'Luteal Phase': return 'from-[#FADADD] to-[#FFABAB]';
      default: return 'from-[#FADADD] to-[#DCC6E0]';
    }
  };

  return (
    <Layout>
      <Header title="Gentle Cycle Tracking" />
      
      <div className="p-4 space-y-6 max-w-md mx-auto">
        {/* Current Phase */}
        <Card className={`bg-gradient-to-r ${getPhaseColor(cycleInfo.currentPhase)}/20`}>
          <div className="text-center space-y-4">
            <Moon className="w-12 h-12 text-[#FADADD] mx-auto" />
            <div>
              <h2 className="text-xl font-bold text-gray-800">{cycleInfo.currentPhase}</h2>
              <p className="text-gray-600">Day {cycleInfo.cycleDay} of {cycleInfo.totalCycleLength}</p>
            </div>
            
            <div className="bg-white/50 rounded-2xl p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Until next period</span>
                <span className="font-semibold text-[#FADADD]">{cycleInfo.daysUntilPeriod} days</span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-[#FADADD] to-[#DCC6E0] h-2 rounded-full"
                  style={{ width: `${(cycleInfo.cycleDay / cycleInfo.totalCycleLength) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Today's Check-in */}
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Today's Check-in</h3>
              <Heart className="w-5 h-5 text-[#FADADD]" />
            </div>
            
            {/* Mood Selection */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">How are you feeling today?</p>
              <div className="flex justify-between">
                {moods.map((mood) => (
                  <button
                    key={mood.value}
                    onClick={() => setCurrentMood(mood.value)}
                    className={`flex flex-col items-center p-3 rounded-2xl transition-all ${
                      currentMood === mood.value 
                        ? 'bg-[#FADADD]/20 scale-110' 
                        : 'hover:bg-[#FADADD]/10'
                    }`}
                  >
                    <span className="text-2xl mb-1">{mood.emoji}</span>
                    <span className="text-xs text-gray-600">{mood.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Symptoms */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Any symptoms today?</p>
              <div className="flex flex-wrap gap-2">
                {commonSymptoms.map((symptom) => (
                  <button
                    key={symptom}
                    onClick={() => toggleSymptom(symptom)}
                    className={`px-3 py-2 rounded-full text-xs transition-all ${
                      symptoms.includes(symptom)
                        ? 'bg-[#FADADD] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-[#FADADD]/20'
                    }`}
                  >
                    {symptom}
                  </button>
                ))}
              </div>
            </div>

            <Button className="w-full">
              Save Today's Check-in 💕
            </Button>
          </div>
        </Card>

        {/* Phase Insights */}
        <Card className="bg-gradient-to-r from-[#FFF9F4] to-[#DCC6E0]/10">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Sun className="w-5 h-5 text-[#FFABAB]" />
              <h3 className="font-semibold text-gray-800">Luteal Phase Tips</h3>
            </div>
            
            <div className="space-y-2 text-sm text-gray-700">
              <p>🌙 Your body is preparing - time for extra self-care</p>
              <p>🍫 Honor your cravings but balance with nourishing foods</p>
              <p>💆‍♀️ Perfect time for gentle movement and relaxation</p>
              <p>📝 Great for reflection and planning activities</p>
            </div>
          </div>
        </Card>

        {/* Cycle Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="text-center">
            <Calendar className="w-8 h-8 text-[#FADADD] mx-auto mb-2" />
            <p className="font-semibold text-gray-800">28 days</p>
            <p className="text-xs text-gray-600">Avg cycle length</p>
          </Card>
          
          <Card className="text-center">
            <TrendingUp className="w-8 h-8 text-[#DCC6E0] mx-auto mb-2" />
            <p className="font-semibold text-gray-800">5 days</p>
            <p className="text-xs text-gray-600">Period length</p>
          </Card>
        </div>

        {/* Period Tracker */}
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Quick Log Period</h3>
              <Droplets className="w-5 h-5 text-[#FFABAB]" />
            </div>
            
            <div className="flex space-x-2">
              <Button variant="secondary" className="flex-1">
                Started Today
              </Button>
              <Button variant="ghost" className="flex-1">
                Ended Today
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Cycle;