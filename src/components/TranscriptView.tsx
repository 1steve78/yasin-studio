'use client';

import React, { useState } from 'react';
import { Search, FileText } from 'lucide-react';

interface TranscriptViewProps {
  transcript: string;
  interimTranscript?: string;
}

export default function TranscriptView({ transcript, interimTranscript }: TranscriptViewProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const highlightText = (text: string, search: string) => {
    if (!search.trim()) return text;

    const parts = text.split(new RegExp(`(${search})`, 'gi'));
    return parts.map((part, index) =>
      part.toLowerCase() === search.toLowerCase() ? (
        <mark key={index} className="bg-yellow-300 px-1 rounded">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <FileText className="text-blue-600" size={24} />
          Full Transcript
        </h2>

        {/* Search Box */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search transcript..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto border border-gray-200">
        {transcript ? (
          <div className="text-gray-700 whitespace-pre-wrap leading-relaxed">
            {highlightText(transcript, searchTerm)}
            {interimTranscript && (
              <span className="text-gray-400 italic"> {interimTranscript}</span>
            )}
          </div>
        ) : (
          <div className="text-center py-12">
            <FileText className="mx-auto text-gray-300 mb-3" size={48} />
            <p className="text-gray-400 italic">
              No transcript available yet. Start recording to begin.
            </p>
          </div>
        )}
      </div>

      {/* Word Count */}
      {transcript && (
        <div className="mt-3 text-sm text-gray-500 flex items-center justify-between">
          <span>Words: {transcript.split(/\s+/).filter(Boolean).length}</span>
          <span>Characters: {transcript.length}</span>
        </div>
      )}
    </div>
  );
}