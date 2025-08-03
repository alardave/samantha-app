import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import Header from '../components/Header';
import Card from '../components/Card';
import { Sparkles, Target, Calendar, MessageCircle, CheckCircle, Circle } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [todaysTasks, setTodaysTasks] = useState([
    { id: '1', title: 'Morning affirmations', completed: false, emoji: '✨' },
    { id: '2', title: 'Drink 8 glasses of water', completed: true, emoji: '💧' },
    { id: '3', title: 'Practice gratitude', completed: false, emoji: '🙏' },
    { id: '4', title: '10 minute walk', completed: false, emoji: '🚶‍♀️' }
  ]);

  useEffect(() => {
    const userData = localStorage.getItem('lumina-user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const completedTasks = todaysTasks.filter(task => task.completed).length;
  const progressPercentage = (completedTasks / todaysTasks.length) * 100;

  const toggleTask = (taskId: string) => {
    setTodaysTasks(prev => 
      prev.map(task => 
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <Layout>
      <Header title="Your Glow Space" />
      
      <div className="p-4 space-y-6 max-w-md mx-auto">
        {/* Welcome Card */}
        <Card className="bg-gradient-to-r from-[#FADADD]/20 to-[#DCC6E0]/20">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-gray-800">
              Good morning, {user?.name || 'Beautiful'} ✨
            </h2>
            <p className="text-gray-600">You're doing amazing. Let's make today glow! 💕</p>
          </div>
        </Card>

        {/* Progress Card */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Today's Progress</h3>
            <span className="text-2xl">🌟</span>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Daily Goals</span>
              <span className="font-semibold text-[#FADADD]">{completedTasks}/{todaysTasks.length}</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-[#FADADD] to-[#DCC6E0] h-3 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            
            <p className="text-sm text-gray-600 text-center">
              {progressPercentage === 100 ? "Amazing! You crushed today! 🎉" : "Keep going, you've got this! 💪"}
            </p>
          </div>
        </Card>

        {/* Quick Tasks */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Today's Tasks</h3>
            <Target className="w-5 h-5 text-[#FADADD]" />
          </div>
          
          <div className="space-y-3">
            {todaysTasks.map((task) => (
              <div 
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className="flex items-center space-x-3 p-3 rounded-2xl hover:bg-[#FADADD]/5 cursor-pointer transition-colors"
              >
                {task.completed ? (
                  <CheckCircle className="w-5 h-5 text-[#FADADD]" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-400" />
                )}
                <span className="text-lg">{task.emoji}</span>
                <span className={`flex-1 ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                  {task.title}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="text-center cursor-pointer hover:scale-105">
            <Calendar className="w-8 h-8 text-[#FADADD] mx-auto mb-2" />
            <p className="font-semibold text-gray-800">Cycle</p>
            <p className="text-xs text-gray-600">Track your cycle</p>
          </Card>
          
          <Card className="text-center cursor-pointer hover:scale-105">
            <MessageCircle className="w-8 h-8 text-[#DCC6E0] mx-auto mb-2" />
            <p className="font-semibold text-gray-800">Chat with Samanta</p>
            <p className="text-xs text-gray-600">Get support</p>
          </Card>
        </div>

        {/* Inspirational Quote */}
        <Card className="bg-gradient-to-r from-[#FFF9F4] to-[#FFABAB]/10 text-center">
          <Sparkles className="w-6 h-6 text-[#FFABAB] mx-auto mb-2" />
          <p className="text-gray-700 italic">"You are becoming the woman you're meant to be"</p>
          <p className="text-xs text-gray-500 mt-2">- Samanta 💕</p>
        </Card>
      </div>
    </Layout>
  );
};

export default Dashboard;