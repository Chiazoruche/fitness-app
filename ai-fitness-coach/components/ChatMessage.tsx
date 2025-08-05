import React from 'react';
import { marked } from 'marked';
import { Message, MessageSender } from '../types';
import { UserIcon, BotIcon, DumbbellIcon, CheckIcon } from './IconComponents';

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
  onLogWorkout?: (messageId: string) => void;
  isLogged?: boolean;
}

const LoadingIndicator = (): React.ReactNode => (
  <div className="flex items-center justify-center space-x-1">
      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
  </div>
);

function ChatMessage({ message, isLoading = false, onLogWorkout, isLogged }: ChatMessageProps): React.ReactNode {
  const isUser = message.sender === MessageSender.USER;
  const isPotentialWorkout = message.sender === MessageSender.AI && 
                             !isLoading && 
                             message.text.toLowerCase().includes('workout');

  const wrapperClasses = `flex items-end gap-3 ${isUser ? 'justify-end' : 'justify-start'}`;
  const bubbleClasses = `max-w-lg lg:max-w-xl px-4 py-3 rounded-2xl shadow ${isUser ? 'bg-cyan-600 text-white rounded-br-none' : 'bg-gray-700 text-gray-200 rounded-bl-none'}`;
  const textClasses = "prose prose-sm prose-invert prose-p:my-0 prose-ul:my-2 prose-ol:my-2";

  const renderContent = (): React.ReactNode => {
    if (isLoading || (message.sender === MessageSender.AI && !message.text)) {
        return <LoadingIndicator />;
    }
    const formattedText = marked.parse(message.text) as string;
    return <div className={textClasses} dangerouslySetInnerHTML={{ __html: formattedText }} />;
  };

  const LogWorkoutButton = (): React.ReactNode => (
    <div className="mt-3 pt-3 border-t border-gray-600/50">
        <button 
            onClick={() => onLogWorkout?.(message.id)}
            disabled={isLogged}
            className="w-full flex items-center justify-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-70 bg-cyan-600/20 text-cyan-300 hover:bg-cyan-600/40 disabled:bg-green-600/30 disabled:text-green-300"
        >
            {isLogged ? (
                <>
                    <CheckIcon className="w-4 h-4" />
                    Workout Logged!
                </>
            ) : (
                <>
                    <DumbbellIcon className="w-4 h-4" />
                    Log this workout
                </>
            )}
        </button>
    </div>
  );

  const UserMessage = (): React.ReactNode => (
    <div className={wrapperClasses}>
      <div className={bubbleClasses}>
        <div className={textClasses}>{message.text}</div>
      </div>
      <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0">
        <UserIcon className="w-5 h-5 text-gray-300" />
      </div>
    </div>
  );

  const AiMessage = (): React.ReactNode => (
     <div className={wrapperClasses}>
        <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0">
            <BotIcon className="w-5 h-5 text-cyan-400" />
        </div>
        <div className={bubbleClasses}>
            {renderContent()}
            {isPotentialWorkout && <LogWorkoutButton />}
        </div>
    </div>
  );

  return isUser ? <UserMessage /> : <AiMessage />;
}

export default ChatMessage;
