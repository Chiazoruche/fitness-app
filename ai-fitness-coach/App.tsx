import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import { getProgress } from './utils/storage';

function App(): React.ReactNode {
  const [workoutsCompleted, setWorkoutsCompleted] = useState<number>(0);

  useEffect(() => {
    const { workoutsCompleted: loadedCount } = getProgress();
    setWorkoutsCompleted(loadedCount);
  }, []);

  return (
    <div className="flex flex-col h-screen font-sans bg-gray-900 text-white">
      <Header workoutsCompleted={workoutsCompleted} />
      <main className="flex-grow flex flex-col items-center justify-center p-4">
        <ChatWindow 
          workoutsCompleted={workoutsCompleted}
          setWorkoutsCompleted={setWorkoutsCompleted} 
        />
      </main>
    </div>
  );
}

export default App;
