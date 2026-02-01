export interface Person {
  id: string;
  name: string;
  count: number;
}

export interface AiResponseState {
  loading: boolean;
  content: string | null;
  error: string | null;
}