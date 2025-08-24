import React from 'react';
import { Sparkles, Shield } from 'lucide-react';

const ChatHeader: React.FC = () => {
  return (
    <div className="bg-white/90 backdrop-blur-sm border-b border-therapy-gray-200 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-therapy-blue-500 to-therapy-green-500 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-therapy-gray-800">MindEase</h1>
            <p className="text-sm text-therapy-gray-600">AI Therapy Assistant</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-xs text-therapy-gray-500">
          <Shield className="w-4 h-4" />
          <span>Safe & Confidential</span>
        </div>
      </div>
      
      <div className="mt-3 p-3 bg-therapy-blue-50 rounded-lg border border-therapy-blue-200">
        <p className="text-sm text-therapy-blue-800">
          👋 Welcome! I'm here to listen and support you. Share whatever's on your mind, and I'll respond with care and understanding.
        </p>
      </div>
    </div>
  );
};

export default ChatHeader;
