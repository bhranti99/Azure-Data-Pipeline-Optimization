
export interface PipelineStat {
  name: string;
  before: number;
  after: number;
}

export interface Message {
  role: 'user' | 'assistant';
  text: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface TechConfig {
  id: string;
  label: string;
  code: string;
  language: string;
}

export interface ImplementationStep {
  title: string;
  description: string;
  subtasks: string[];
}
