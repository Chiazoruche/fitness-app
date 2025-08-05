import React from 'react';

interface QuickPromptsProps {
  prompts: string[];
  onSendPrompt: (prompt: string) => void;
}

function QuickPrompts({ prompts, onSendPrompt }: QuickPromptsProps): React.ReactNode {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-4 px-2">
      {prompts.map((prompt, index) => (
        <button
          key={index}
          onClick={() => onSendPrompt(prompt)}
          className="bg-gray-700 hover:bg-gray-600 text-gray-200 text-sm font-medium py-2 px-4 rounded-full transition-colors duration-200"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}

export default QuickPrompts;
