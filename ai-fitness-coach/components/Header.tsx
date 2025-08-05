import React from 'react';
import { BotIcon, TrophyIcon } from './IconComponents';

interface HeaderProps {
    workoutsCompleted: number;
}

function Header({ workoutsCompleted }: HeaderProps): React.ReactNode {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4 shadow-lg">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <BotIcon className="w-8 h-8 text-cyan-400" />
          <div>
            <h1 className="text-xl font-bold text-white tracking-wide">AI Fitness Coach</h1>
            <p className="text-sm text-gray-400">Your personal AI-powered fitness and nutrition guide</p>
          </div>
        </div>
        {workoutsCompleted > 0 && (
          <div className="flex items-center space-x-2 bg-gray-700/50 px-3 py-1.5 rounded-full">
            <TrophyIcon className="w-5 h-5 text-yellow-400" />
            <span className="font-bold text-white">{workoutsCompleted}</span>
            <span className="text-sm text-gray-300 hidden sm:inline">Workouts Logged</span>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
