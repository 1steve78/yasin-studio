'use client';

import React, { useState, useEffect } from 'react';
import { Mic, Square, Sparkles, Download, FileText, Mail, Copy } from 'lucide-react';
import { downloadTextFile, copyToClipboard, generateEmailDraft } from '@/lib/utils';
import { MeetingData } from '@/lib/types';

interface RecordingControlsProps {
  isRecording: boolean;
  hasTranscript: boolean;
  isProcessing: boolean;
  onStart: () => void;
  onStop: () => void;
  onAnalyze: () => void;
  transcript: string;
  meetingData: MeetingData | null;
}

export default function RecordingControls({
  isRecording,
  hasTranscript,
  isProcessing,
  onStart,
  onStop,
  onAnalyze,
  transcript,
  meetingData,
}: RecordingControlsProps) {
  const [recordingTime, setRecordingTime] = useState(0);
  const [showCopied, setShowCopied] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDownloadTranscript = () => {
    const filename = `meeting-transcript-${new Date().toISOString().split('T')[0]}.txt`;
    downloadTextFile(filename, transcript);
  };

  const handleDownloadSummary = () => {
    if (!meetingData) return;
    
    const summaryText = `
MEETING SUMMARY
Date: ${new Date().toLocaleString()}

OVERVIEW
${meetingData.summary}

ACTION ITEMS
${meetingData.actionItems.map((item, i) => `${i + 1}. ${item.task}${item.owner ? ` (Owner: ${item.owner})` : ''}`).join('\n')}

KEY DECISIONS
${meetingData.decisions.map((item, i) => `${i + 1}. ${item}`).join('\n')}

PARTICIPANTS
${meetingData.participants.join(', ')}

TOPICS DISCUSSED
${meetingData.topics.map((item, i) => `${i + 1}. ${item}`).join('\n')}

QUESTIONS
${meetingData.questions.map((q, i) => `${i + 1}. ${q.question}${q.answered ? ` - Answered: ${q.answer}` : ' - Follow-up needed'}`).join('\n')}

FULL TRANSCRIPT
${transcript}
    `.trim();

    const filename = `meeting-summary-${new Date().toISOString().split('T')[0]}.txt`;
    downloadTextFile(filename, summaryText);
  };

  const handleCopyEmail = () => {
    if (!meetingData) return;
    const emailDraft = generateEmailDraft(meetingData, transcript);
    copyToClipboard(emailDraft);
    setShowCopied(true);
    setTimeout(() => setShowCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div className="flex flex-wrap gap-4 items-center justify-center">
        {/* Start/Stop Recording */}
        {!isRecording ? (
          <button
            onClick={onStart}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-md"
          >
            <Mic size={20} />
            Start Recording
          </button>
        ) : (
          <button
            onClick={onStop}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors animate-pulse shadow-md"
          >
            <Square size={20} />
            Stop Recording
          </button>
        )}

        {/* Analyze Button */}
        <button
          onClick={onAnalyze}
          disabled={!hasTranscript || isProcessing}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
        >
          <Sparkles size={20} />
          {isProcessing ? 'Analyzing...' : 'Analyze with AI'}
        </button>

        {/* Download Transcript */}
        <button
          onClick={handleDownloadTranscript}
          disabled={!hasTranscript}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
        >
          <Download size={20} />
          Download Transcript
        </button>

        {/* Download Summary */}
        {meetingData && (
          <button
            onClick={handleDownloadSummary}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-md"
          >
            <FileText size={20} />
            Download Summary
          </button>
        )}

        {/* Copy Email Draft */}
        {meetingData && (
          <button
            onClick={handleCopyEmail}
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-md relative"
          >
            {showCopied ? <Copy size={20} className="text-green-300" /> : <Mail size={20} />}
            {showCopied ? 'Copied!' : 'Copy Email Draft'}
          </button>
        )}
      </div>

      {/* Recording Time Display */}
      {isRecording && (
        <div className="mt-4 text-center">
          <div className="flex items-center justify-center gap-3">
            <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
            <span className="font-mono text-2xl font-bold text-red-600">
              {formatTime(recordingTime)}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">Recording in progress...</p>
        </div>
      )}
    </div>
  );
}