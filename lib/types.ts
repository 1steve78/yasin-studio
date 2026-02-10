export interface MeetingData {
  summary: string;
  actionItems: ActionItem[];
  decisions: string[];
  participants: string[];
  topics: string[];
  questions: Question[];
  speakingStats?: SpeakingStats;
}

export interface ActionItem {
  id: string;
  task: string;
  owner?: string;
  completed: boolean;
}

export interface Question {
  question: string;
  answered: boolean;
  answer?: string;
}

export interface SpeakingStats {
  totalDuration: number;
  speakers: {
    name: string;
    duration: number;
    percentage: number;
  }[];
}

export interface TranscriptEntry {
  speaker: string;
  text: string;
  timestamp: Date;
}

export interface Bookmark {
  id: string;
  timestamp: Date;
  note: string;
  transcriptIndex: number;
}