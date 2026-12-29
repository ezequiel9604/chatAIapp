export type MessagePart =
  | { type: 'text'; content: string }
  | { type: 'code'; language: string; content: string };

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  parts: MessagePart[];
}
