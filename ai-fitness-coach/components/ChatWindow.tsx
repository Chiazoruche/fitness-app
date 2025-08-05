import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Chat } from '@google/genai';
import { Message, MessageSender } from '../types';
import { createChatSession } from '../services/geminiService';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import QuickPrompts from './QuickPrompts';
import { getProgress, saveProgress } from '../utils/storage';

interface ChatWindowProps {
  workoutsCompleted: number;
  setWorkoutsCompleted: React.Dispatch<React.SetStateAction<number>>;
}

function ChatWindow({ workoutsCompleted, setWorkoutsCompleted }: ChatWindowProps): React.ReactNode {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [loggedMessageIds, setLoggedMessageIds] = useState<Set<string>>(new Set());
    const chatRef = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    const scrollToBottom = (): void => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);
    
    useEffect(() => {
        const { loggedMessageIds: loadedIds } = getProgress();
        setLoggedMessageIds(new Set(loadedIds));
    }, []);

    const initializeChat = useCallback(async () => {
        setIsLoading(true);
        try {
            const chat = createChatSession();
            chatRef.current = chat;
            
            const stream = await chat.sendMessageStream({ message: "" });
            
            const aiMessageId = Date.now().toString();
            setMessages([{ id: aiMessageId, text: '', sender: MessageSender.AI }]);
            
            let fullResponse = '';
            for await (const chunk of stream) {
                fullResponse += chunk.text;
                setMessages([{ id: aiMessageId, text: fullResponse, sender: MessageSender.AI }]);
            }

        } catch (error) {
            console.error("Initialization failed:", error);
            setMessages([{ 
                id: 'error-init', 
                text: "Sorry, I couldn't connect to the AI coach. Please check the API key and refresh.", 
                sender: MessageSender.AI 
            }]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        initializeChat();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleSendMessage = async (text: string): Promise<void> => {
        if (isLoading || !text.trim() || !chatRef.current) return;
        
        const userMessage: Message = { id: Date.now().toString(), text, sender: MessageSender.USER };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        const aiMessageId = (Date.now() + 1).toString();
        setMessages(prev => [...prev, { id: aiMessageId, text: '', sender: MessageSender.AI }]);

        try {
            const stream = await chatRef.current.sendMessageStream({ message: text });

            let fullResponse = '';
            for await (const chunk of stream) {
                fullResponse += chunk.text;
                setMessages(prev =>
                    prev.map(msg =>
                        msg.id === aiMessageId ? { ...msg, text: fullResponse } : msg
                    )
                );
            }
        } catch (error) {
            console.error("Error sending message:", error);
            setMessages(prev =>
                prev.map(msg =>
                    msg.id === aiMessageId ? { ...msg, text: "I'm having trouble responding right now. Please try again later." } : msg
                )
            );
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleLogWorkout = (messageId: string): void => {
        if (loggedMessageIds.has(messageId)) return;
        
        const newLoggedIds = new Set(loggedMessageIds).add(messageId);
        setLoggedMessageIds(newLoggedIds);

        const newCount = workoutsCompleted + 1;
        setWorkoutsCompleted(newCount);
        
        saveProgress(newCount, newLoggedIds);

        handleSendMessage("I've just finished that workout! Feeling great.");
    };

    const QUICK_PROMPTS = [
        "Give me a 10-minute ab workout",
        "What are some healthy snack ideas?",
        "How can I improve my posture?",
        "Create a beginner weekly workout plan"
    ];

    return (
        <div className="flex flex-col h-full max-h-[85vh] w-full max-w-4xl bg-gray-800 rounded-xl shadow-2xl border border-gray-700 overflow-hidden">
            <div className="flex-grow p-6 overflow-y-auto">
                <div className="flex flex-col space-y-4">
                    {messages.map((msg) => (
                        <ChatMessage 
                            key={msg.id} 
                            message={msg}
                            onLogWorkout={handleLogWorkout}
                            isLogged={loggedMessageIds.has(msg.id)}
                        />
                    ))}
                    {isLoading && messages.length > 0 && messages[messages.length-1].sender === MessageSender.USER && (
                        <ChatMessage 
                            message={{id: 'loading', text: '', sender: MessageSender.AI}} 
                            isLoading={true} 
                        />
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>
            {messages.filter(m => m.sender === MessageSender.USER).length === 0 && !isLoading && (
                 <QuickPrompts prompts={QUICK_PROMPTS} onSendPrompt={handleSendMessage} />
            )}
            <div className="p-4 border-t border-gray-700 bg-gray-800">
                <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
            </div>
        </div>
    );
}

export default ChatWindow;
