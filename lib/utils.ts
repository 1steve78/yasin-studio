import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${secs}s`;
  }
  if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  }
  return `${secs}s`;
}

export function downloadTextFile(filename: string, content: string) {
  const element = document.createElement('a');
  const file = new Blob([content], { type: 'text/plain' });
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}

export function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text);
}

export function generateEmailDraft(meetingData: any, transcript: string): string {
  return `Subject: Meeting Summary - ${new Date().toLocaleDateString()}

Hi Team,

Here's a summary of our meeting from ${new Date().toLocaleString()}:

SUMMARY
${meetingData.summary}

ACTION ITEMS
${meetingData.actionItems.map((item: any, i: number) => `${i + 1}. ${item.task}${item.owner ? ` (Owner: ${item.owner})` : ''}`).join('\n')}

KEY DECISIONS
${meetingData.decisions.map((d: string, i: number) => `${i + 1}. ${d}`).join('\n')}

QUESTIONS DISCUSSED
${meetingData.questions.map((q: any, i: number) => `${i + 1}. ${q.question}${q.answered ? ` - Answered: ${q.answer}` : ' - Follow-up needed'}`).join('\n')}

Please review and let me know if I missed anything.

Best regards`;
}