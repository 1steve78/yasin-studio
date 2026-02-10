'use client';

import { useState } from 'react';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import RecordingControls from '@/components/RecordingComponents';
import TranscriptView from '@/components/TranscriptView';
import SummaryView from '@/components/SummaryView';
import ActionItemsView from '@/components/ActionItemsView';
import { MeetingData } from '@/lib/types';
import { Mic } from 'lucide-react';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm',
  weight: ['400', '500', '600', '700'],
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['500', '600', '700'],
});

export default function Home() {
  const { isRecording, transcript, interimTranscript, start, stop, reset, isSupported } =
    useSpeechRecognition();
  
  const [meetingData, setMeetingData] = useState<MeetingData | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState<'transcript' | 'summary' | 'actions'>('transcript');
  const [startTime, setStartTime] = useState<Date | null>(null);

  const handleStart = () => {
    start();
    setStartTime(new Date());
    setMeetingData(null);
  };

  const handleStop = () => {
    stop();
  };

  const analyzeTranscript = async () => {
    if (!transcript.trim()) {
      alert('No transcript to analyze');
      return;
    }

    setIsProcessing(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze');
      }

      const result = await response.json();
      setMeetingData(result.data);
      setActiveTab('summary');
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to analyze transcript');
    } finally {
      setIsProcessing(false);
    }
  };

  if (isSupported === false) {
    return (
      <div
        className={`${dmSans.variable} ${playfair.variable} min-h-screen bg-[#f6f1ea] font-[var(--font-dm)] text-[#1a1a1a]`}
      >
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-6">
          <div className="pointer-events-none absolute -left-16 top-10 h-72 w-72 rounded-full bg-[#f7c9a8]/60 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#b8d5ff]/40 blur-3xl" />
          <div className="relative max-w-md rounded-3xl border border-[#1a1a1a]/10 bg-white/80 p-8 text-center shadow-[0_25px_60px_rgba(26,26,26,0.12)] backdrop-blur">
            <h1 className="font-[var(--font-playfair)] text-2xl sm:text-3xl">
              Browser Not Supported
            </h1>
            <p className="mt-3 text-sm text-[#3f3a37]">
            Your browser doesn't support speech recognition. Please use Chrome or Edge.
          </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main
      className={`${dmSans.variable} ${playfair.variable} min-h-screen bg-[#f6f1ea] font-[var(--font-dm)] text-[#1a1a1a]`}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#f7c9a8]/55 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-[28rem] w-[28rem] rounded-full bg-[#b8d5ff]/40 blur-3xl" />

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 pb-12 pt-10 sm:px-10">
        {/* Header */}
          <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/75 p-8 shadow-[0_25px_60px_rgba(26,26,26,0.12)] backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#7a5f52]">
                  Yasin Studio · Admin Tool
                </p>
                <h1 className="mt-4 flex items-center gap-4 font-[var(--font-playfair)] text-3xl sm:text-4xl">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1a1a1a] text-[#f6f1ea]">
                    <Mic size={24} />
                  </span>
                  Meeting Assistant
                </h1>
                <p className="mt-3 max-w-2xl text-sm text-[#3f3a37] sm:text-base">
                  Capture conversations, transcribe in real time, and turn meetings into crisp
                  summaries and action items.
                </p>
              </div>
              <div className="rounded-2xl border border-[#1a1a1a]/10 bg-[#f7c9a8]/45 px-5 py-3 text-xs uppercase tracking-[0.25em] text-[#7a5f52]">
                Powered by Google AI Studio
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/80 p-6 shadow-sm">
            <RecordingControls
              isRecording={isRecording}
              hasTranscript={!!transcript}
              isProcessing={isProcessing}
              onStart={handleStart}
              onStop={handleStop}
              onAnalyze={analyzeTranscript}
              transcript={transcript}
              meetingData={meetingData}
            />
          </div>

        {/* Content Area */}
        {(transcript || meetingData) && (
          <div className="rounded-3xl border border-[#1a1a1a]/10 bg-white/75 shadow-[0_20px_50px_rgba(26,26,26,0.1)] backdrop-blur">
            <div className="flex flex-wrap border-b border-[#1a1a1a]/10">
              <button
                onClick={() => setActiveTab('transcript')}
                className={`flex-1 px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] transition ${
                  activeTab === 'transcript'
                    ? 'bg-[#1a1a1a] text-[#f6f1ea]'
                    : 'bg-transparent text-[#3f3a37] hover:bg-[#f0e7dd]'
                }`}
              >
                Transcript
              </button>
              <button
                onClick={() => setActiveTab('summary')}
                disabled={!meetingData}
                className={`flex-1 px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] transition ${
                  activeTab === 'summary'
                    ? 'bg-[#1a1a1a] text-[#f6f1ea]'
                    : 'bg-transparent text-[#3f3a37] hover:bg-[#f0e7dd]'
                } disabled:cursor-not-allowed disabled:opacity-40`}
              >
                Summary
              </button>
              <button
                onClick={() => setActiveTab('actions')}
                disabled={!meetingData}
                className={`flex-1 px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] transition ${
                  activeTab === 'actions'
                    ? 'bg-[#1a1a1a] text-[#f6f1ea]'
                    : 'bg-transparent text-[#3f3a37] hover:bg-[#f0e7dd]'
                } disabled:cursor-not-allowed disabled:opacity-40`}
              >
                Action Items
              </button>
            </div>

            {/* Tab Content */}
            <div className="p-6 sm:p-8">
              {activeTab === 'transcript' && (
                <TranscriptView
                  transcript={transcript}
                  interimTranscript={interimTranscript}
                />
              )}
              {activeTab === 'summary' && meetingData && (
                <SummaryView meetingData={meetingData} />
              )}
              {activeTab === 'actions' && meetingData && (
                <ActionItemsView actionItems={meetingData.actionItems} />
              )}
            </div>
          </div>
        )}
      </div>
      </div>
    </main>
  );
}
