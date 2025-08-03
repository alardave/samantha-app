import React, { useState } from 'react';
import Layout from '../components/Layout';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import { CheckCircle, Circle, Plus, Flame, Calendar } from 'lucide-react';

const Tasks: React.FC = () => {
  const [tasks, setTasks] = useState([
    {
      id: '1',
      title: 'Morning affirmations',
      category: 'Mental',
      completed: false,
      streak: 5,
      priority: 'high' as const,
      emoji: '✨'
    },
    {
      id: '2',
      title: 'Drink 8 glasses of water',
      category: 'Health',
      completed: true,
      streak: 12,
      priority: 'medium' as const,
      emoji: '💧'
    },
    {
      id: '3',
      title: 'Practice gratitude',
      category: 'Mental',
      completed: false,
      streak: 8,
      priority: 'high' as const,
      emoji: '🙏'
    },
    {
      id: '4',
      title: '10 minute walk',
      category: 'Body',
      completed: false,
      streak: 3,
      priority: 'medium' as const,
      emoji: '🚶‍♀️'
    },
    {
      id: '5',
      title: 'Skincare routine',
      category: 'Self Care',
      completed: true,
      streak: 15,
      priority: 'low' as const,
      emoji: '🧴'
    },
    {
      id: '6',
      title: 'Read for 20 minutes',
      category: 'Growth',
      completed: false,
      streak: 7,
      priority: 'medium' as const,
      emoji: '📚'
    }
  ]);

  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const toggleTask = (taskId: string) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === taskId ? { 
          ...task, 
          completed: !task.completed,
          streak: !task.completed ? task.streak + 1 : task.streak
        } : task
      )
    );
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter(task => task.completed).length;
  const totalCount = tasks.length;
  const progressPercentage = (completedCount / totalCount) * 100;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-[#FFABAB]';
      case 'medium': return 'border-l-[#DCC6E0]';
      case 'low': return 'border-l-[#FADADD]';
      default: return 'border-l-gray-300';
    }
  };

  return (
    <Layout>
      <Header 
        title="Today's Tasks" 
        action={
          <button className="p-2 rounded-full bg-[#FADADD]/10 hover:bg-[#FADADD]/20 transition-colors">
            <Plus className="w-5 h-5 text-[#FADADD]" />
          </button>
        }
      />
      
      <div className="p-4 space-y-6 max-w-md mx-auto">
        {/* Progress Overview */}
        <Card className="bg-gradient-to-r from-[#FADADD]/10 to-[#DCC6E0]/10">
          <div className="text-center space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{completedCount}/{totalCount} Complete</h2>
              <p className="text-gray-600">You're doing amazing today! 🌟</p>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div 
                className="bg-gradient-to-r from-[#FADADD] to-[#DCC6E0] h-4 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                style={{ width: `${progressPercentage}%` }}
              >
                {progressPercentage > 20 && (
                  <span className="text-xs text-white font-semibold">
                    {Math.round(progressPercentage)}%
                  </span>
                )}
              </div>
            </div>
            
            <div className="flex justify-center space-x-6 text-sm">
              <div className="text-center">
                <div className="font-bold text-[#FADADD]">28</div>
                <div className="text-gray-600">Day Streak</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-[#DCC6E0]">156</div>
                <div className="text-gray-600">Total Done</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Filter Buttons */}
        <div className="flex space-x-2">
          {(['all', 'pending', 'completed'] as const).map((filterType) => (
            <Button
              key={filterType}
              variant={filter === filterType ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setFilter(filterType)}
              className="capitalize flex-1"
            >
              {filterType === 'all' ? 'All Tasks' : filterType}
            </Button>
          ))}
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <Card 
              key={task.id} 
              className={`border-l-4 ${getPriorityColor(task.priority)} hover:scale-[1.01] cursor-pointer`}
              onClick={() => toggleTask(task.id)}
            >
              <div className="flex items-center space-x-4">
                {task.completed ? (
                  <CheckCircle className="w-6 h-6 text-[#FADADD] flex-shrink-0" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-400 flex-shrink-0" />
                )}
                
                <span className="text-2xl flex-shrink-0">{task.emoji}</span>
                
                <div className="flex-1 min-w-0">
                  <h3 className={`font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                    {task.title}
                  </h3>
                  <div className="flex items-center space-x-3 mt-1">
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      {task.category}
                    </span>
                    {task.streak > 0 && (
                      <div className="flex items-center space-x-1 text-xs text-[#FFABAB]">
                        <Flame className="w-3 h-3" />
                        <span>{task.streak}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Motivational Card */}
        <Card className="bg-gradient-to-r from-[#FFF9F4] to-[#FFABAB]/10 text-center">
          <div className="space-y-3">
            <Calendar className="w-8 h-8 text-[#FFABAB] mx-auto" />
            <h3 className="font-semibold text-gray-800">Tomorrow's Preview</h3>
            <p className="text-sm text-gray-600">3 new gentle tasks are waiting to help you glow ✨</p>
            <Button variant="secondary" size="sm">
              Preview Tomorrow
            </Button>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Tasks;