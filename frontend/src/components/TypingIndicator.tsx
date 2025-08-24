import React from 'react';
import { Bot } from 'lucide-react';

const TypingIndicator: React.FC = () => {
  return (
    <div className="flex justify-start mb-4">
      <div className="flex items-start space-x-2 max-w-xs lg:max-w-md">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-therapy-green-500 flex items-center justify-center">
          <Bot className="w-4 h-4 text-white" />
        </div>
        
        <div className="flex flex-col items-start">
          <div className="chat-bubble ai-bubble">
            <div className="typing-indicator">
              <span className="text-sm text-therapy-gray-600 mr-2">MindEase is thinking</span>
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
