import React, { useState } from 'react';
import Layout from '../components/Layout';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import { Target, Plus, Sparkles, Calendar, TrendingUp } from 'lucide-react';

const Goals: React.FC = () => {
  const [goals, setGoals] = useState([
    {
      id: '1',
      title: 'Build Daily Confidence',
      description: 'Practice self-affirmations and positive self-talk',
      category: 'confidence',
      progress: 65,
      daysLeft: 18,
      color: 'from-[#FADADD] to-[#DCC6E0]'
    },
    {
      id: '2',
      title: 'Create Morning Routine',
      description: 'Establish a peaceful start to each day',
      category: 'mental-reset',
      progress: 40,
      daysLeft: 25,
      color: 'from-[#DCC6E0] to-[#FFABAB]'
    },
    {
      id: '3',
      title: 'Improve Energy Levels',
      description: 'Focus on nutrition and gentle movement',
      category: 'body-boost',
      progress: 80,
      daysLeft: 12,
      color: 'from-[#FFABAB] to-[#FFF9F4]'
    }
  ]);

  const [showNewGoal, setShowNewGoal] = useState(false);

  return (
    <Layout>
      <Header 
        title="Your Goals" 
        action={
          <button
            onClick={() => setShowNewGoal(true)}
            className="p-2 rounded-full bg-[#FADADD]/10 hover:bg-[#FADADD]/20 transition-colors"
          >
            <Plus className="w-5 h-5 text-[#FADADD]" />
          </button>
        }
      />
      
      <div className="p-4 space-y-6 max-w-md mx-auto">
        {/* Stats Overview */}
        <Card className="bg-gradient-to-r from-[#FADADD]/10 to-[#DCC6E0]/10">
          <div className="text-center space-y-4">
            <Sparkles className="w-12 h-12 text-[#FADADD] mx-auto" />
            <div>
              <h2 className="text-2xl font-bold text-gray-800">3 Active Goals</h2>
              <p className="text-gray-600">You're 62% of the way to your glow-up! ✨</p>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center">
                <div className="text-xl font-bold text-[#FADADD]">62%</div>
                <div className="text-xs text-gray-600">Avg Progress</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-[#DCC6E0]">18</div>
                <div className="text-xs text-gray-600">Days Left</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-[#FFABAB]">7</div>
                <div className="text-xs text-gray-600">Day Streak</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Active Goals */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
            <Target className="w-5 h-5 mr-2 text-[#FADADD]" />
            Active Goals
          </h3>
          
          {goals.map((goal) => (
            <Card key={goal.id} className="hover:scale-[1.02] cursor-pointer">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">{goal.title}</h3>
                    <p className="text-sm text-gray-600">{goal.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-[#FADADD]">{goal.progress}%</div>
                    <div className="text-xs text-gray-500">{goal.daysLeft} days left</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`bg-gradient-to-r ${goal.color} h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>
                  
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">
                      <Calendar className="w-3 h-3 inline mr-1" />
                      Started 12 days ago
                    </span>
                    <span className="text-[#FADADD] font-medium">
                      <TrendingUp className="w-3 h-3 inline mr-1" />
                      On track
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* AI Goal Suggestion */}
        <Card className="bg-gradient-to-r from-[#FFF9F4] to-[#FADADD]/5 border-2 border-dashed border-[#FADADD]/30">
          <div className="text-center space-y-3">
            <Sparkles className="w-8 h-8 text-[#FADADD] mx-auto" />
            <h3 className="font-semibold text-gray-800">Ready for a new challenge?</h3>
            <p className="text-sm text-gray-600">Let me create a personalized goal just for you based on your progress! 💫</p>
            <Button variant="secondary" size="sm" className="mt-3">
              Generate New Goal ✨
            </Button>
          </div>
        </Card>

        {/* Completed Goals */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-800">Recently Completed 🎉</h3>
          
          <Card className="opacity-75">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-[#FADADD] rounded-full"></div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-700">Establish Sleep Routine</h4>
                <p className="text-sm text-gray-500">Completed 3 days ago</p>
              </div>
              <span className="text-xl">✅</span>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Goals;