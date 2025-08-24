import React, { useState, useRef, useEffect } from 'react';
import { Send, Heart } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  return (
    <div className="border-t border-therapy-gray-200 bg-white/80 backdrop-blur-sm p-4">
      <form onSubmit={handleSubmit} className="flex items-end space-x-3">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Share your thoughts with MindEase..."
            className="w-full resize-none border border-therapy-gray-300 rounded-2xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-therapy-blue-500 focus:border-transparent max-h-32"
            rows={1}
            disabled={isLoading}
          />
          <div className="absolute right-3 bottom-3">
            <Heart className="w-4 h-4 text-therapy-gray-400" />
          </div>
        </div>
        
        <button
          type="submit"
          disabled={!message.trim() || isLoading}
          className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
            message.trim() && !isLoading
              ? 'bg-therapy-blue-500 hover:bg-therapy-blue-600 text-white shadow-lg hover:shadow-xl'
              : 'bg-therapy-gray-200 text-therapy-gray-400 cursor-not-allowed'
          }`}
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
      
      <div className="mt-2 text-xs text-therapy-gray-500 text-center">
        MindEase is here to listen and support you 💙
      </div>
    </div>
  );
};

export default ChatInput;
