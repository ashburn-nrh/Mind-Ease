export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: number;
}

export interface ChatResponse {
  response: string;
  session_id: string;
}

export interface ChatRequest {
  message: string;
  session_id?: string;
}

export interface SessionResponse {
  session_id: string;
}
