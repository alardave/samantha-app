import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import { User, Settings, Crown, Sparkles, Award, Calendar, Target, TrendingUp, Edit } from 'lucide-react';

const Profile: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('lumina-user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const stats = [
    { label: 'Goals Completed', value: '12', icon: Target, color: 'text-[#FADADD]' },
    { label: 'Current Streak', value: '28', icon: Award, color: 'text-[#DCC6E0]' },
    { label: 'Days Active', value: '89', icon: Calendar, color: 'text-[#FFABAB]' },
    { label: 'Growth Score', value: '85%', icon: TrendingUp, color: 'text-[#FADADD]' }
  ];

  const achievements = [
    { title: 'First Week Complete', emoji: '🌱', unlocked: true },
    { title: 'Confidence Builder', emoji: '✨', unlocked: true },
    { title: 'Wellness Warrior', emoji: '💪', unlocked: true },
    { title: 'That Girl Energy', emoji: '👑', unlocked: false },
    { title: 'Glow Up Queen', emoji: '🌟', unlocked: false },
    { title: 'Self-Love Master', emoji: '💕', unlocked: false }
  ];

  const glowPaths = {
    'mental-reset': { title: 'Mental Reset', emoji: '🧠' },
    'confidence-build': { title: 'Confidence Build', emoji: '✨' },
    'body-boost': { title: 'Body Boost', emoji: '💪' },
    'balance-mood': { title: 'Balance Mood', emoji: '🌙' },
    'that-girl': { title: 'Become That Girl', emoji: '👑' }
  };

  return (
    <Layout>
      <Header 
        title="Your Glow Profile" 
        action={
          <button
            onClick={() => setEditMode(!editMode)}
            className="p-2 rounded-full bg-[#FADADD]/10 hover:bg-[#FADADD]/20 transition-colors"
          >
            <Edit className="w-5 h-5 text-[#FADADD]" />
          </button>
        }
      />
      
      <div className="p-4 space-y-6 max-w-md mx-auto">
        {/* Profile Header */}
        <Card className="bg-gradient-to-r from-[#FADADD]/20 to-[#DCC6E0]/20 text-center">
          <div className="space-y-4">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-[#FADADD] to-[#DCC6E0] rounded-full flex items-center justify-center mx-auto">
                <User className="w-10 h-10 text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-[#FFABAB] rounded-full flex items-center justify-center">
                <Crown className="w-4 h-4 text-white" />
              </div>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{user?.name || 'Beautiful Soul'}</h2>
              <p className="text-gray-600">Glowing up every day ✨</p>
            </div>

            <div className="bg-white/50 rounded-2xl p-3">
              <p className="text-sm text-gray-700">Current Path</p>
              <div className="flex items-center justify-center space-x-2 mt-1">
                <span className="text-xl">{glowPaths[user?.glowPath as keyof typeof glowPaths]?.emoji}</span>
                <span className="font-semibold text-gray-800">
                  {glowPaths[user?.glowPath as keyof typeof glowPaths]?.title}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center">
              <div className="space-y-2">
                <stat.icon className={`w-8 h-8 mx-auto ${stat.color}`} />
                <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                <div className="text-xs text-gray-600">{stat.label}</div>
              </div>
            </Card>
          ))}
        </div>

        {/* Achievements */}
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Achievements</h3>
              <Sparkles className="w-5 h-5 text-[#FADADD]" />
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement.title}
                  className={`text-center p-3 rounded-2xl transition-all ${
                    achievement.unlocked 
                      ? 'bg-gradient-to-br from-[#FADADD]/20 to-[#DCC6E0]/20 scale-105' 
                      : 'bg-gray-100 opacity-50'
                  }`}
                >
                  <div className="text-2xl mb-1">{achievement.emoji}</div>
                  <div className={`text-xs ${achievement.unlocked ? 'text-gray-800' : 'text-gray-500'}`}>
                    {achievement.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Weekly Reflection */}
        <Card className="bg-gradient-to-r from-[#FFF9F4] to-[#FFABAB]/10">
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-800">This Week's Reflection 💭</h3>
            <p className="text-sm text-gray-700 italic">
              "I'm learning to be gentler with myself and celebrate small wins. Every day I'm becoming more of who I'm meant to be."
            </p>
            <Button variant="secondary" size="sm" className="w-full">
              Update Reflection
            </Button>
          </div>
        </Card>

        {/* Settings & Preferences */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
            <Settings className="w-5 h-5 mr-2 text-[#FADADD]" />
            Settings
          </h3>
          
          <Card>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Daily Reminders</span>
                <button className="w-12 h-6 bg-[#FADADD] rounded-full relative transition-colors">
                  <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 transition-transform"></div>
                </button>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Period Predictions</span>
                <button className="w-12 h-6 bg-[#FADADD] rounded-full relative transition-colors">
                  <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 transition-transform"></div>
                </button>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Weekly Check-ins</span>
                <button className="w-12 h-6 bg-gray-300 rounded-full relative transition-colors">
                  <div className="w-5 h-5 bg-white rounded-full absolute left-0.5 top-0.5 transition-transform"></div>
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* App Info */}
        <Card className="text-center">
          <div className="space-y-2">
            <Sparkles className="w-8 h-8 text-[#FADADD] mx-auto" />
            <h3 className="font-semibold text-gray-800">Lumina v1.0</h3>
            <p className="text-sm text-gray-600">Made with love for your glow-up journey 💕</p>
            <div className="flex space-x-2 justify-center">
              <Button variant="ghost" size="sm">Privacy</Button>
              <Button variant="ghost" size="sm">Support</Button>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Profile;