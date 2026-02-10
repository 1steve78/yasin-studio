'use client';

import React from 'react';
import { Sparkles, Users, Search, CheckSquare, HelpCircle } from 'lucide-react';
import { MeetingData } from '@/lib/types';

interface SummaryViewProps {
  meetingData: MeetingData;
}

export default function SummaryView({ meetingData }: SummaryViewProps) {
  return (
    <div className="space-y-6">
      {/* Meeting Summary */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
          <Sparkles className="text-purple-600" size={24} />
          Meeting Summary
        </h2>
        <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
          <p className="text-gray-700 leading-relaxed">{meetingData.summary}</p>
        </div>
      </div>

      {/* Participants */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
          <Users className="text-blue-600" size={20} />
          Participants ({meetingData.participants.length})
        </h3>
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex flex-wrap gap-2">
            {meetingData.participants.length > 0 ? (
              meetingData.participants.map((participant, index) => (
                <span
                  key={index}
                  className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {participant}
                </span>
              ))
            ) : (
              <p className="text-gray-500 italic">No participants identified</p>
            )}
          </div>
        </div>
      </div>

      {/* Key Topics */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
          <Search className="text-green-600" size={20} />
          Key Topics Discussed
        </h3>
        <div className="bg-green-50 rounded-lg p-4">
          <ul className="space-y-2">
            {meetingData.topics.length > 0 ? (
              meetingData.topics.map((topic, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">•</span>
                  <span className="text-gray-700">{topic}</span>
                </li>
              ))
            ) : (
              <p className="text-gray-500 italic">No topics identified</p>
            )}
          </ul>
        </div>
      </div>

      {/* Key Decisions */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
          <CheckSquare className="text-indigo-600" size={20} />
          Key Decisions Made
        </h3>
        <div className="bg-indigo-50 rounded-lg p-4">
          <ul className="space-y-2">
            {meetingData.decisions.length > 0 ? (
              meetingData.decisions.map((decision, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">{index + 1}.</span>
                  <span className="text-gray-700">{decision}</span>
                </li>
              ))
            ) : (
              <p className="text-gray-500 italic">No decisions recorded</p>
            )}
          </ul>
        </div>
      </div>

      {/* Questions */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
          <HelpCircle className="text-amber-600" size={20} />
          Questions Discussed
        </h3>
        <div className="bg-amber-50 rounded-lg p-4">
          <div className="space-y-3">
            {meetingData.questions.length > 0 ? (
              meetingData.questions.map((q, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg ${
                    q.answered ? 'bg-green-100 border-l-4 border-green-500' : 'bg-red-100 border-l-4 border-red-500'
                  }`}
                >
                  <p className="font-medium text-gray-800">Q: {q.question}</p>
                  {q.answered && q.answer && (
                    <p className="text-sm text-gray-600 mt-1">
                      <span className="font-semibold">A:</span> {q.answer}
                    </p>
                  )}
                  {!q.answered && (
                    <p className="text-sm text-red-600 mt-1 italic">Follow-up needed</p>
                  )}
                </div>
              ))
            ) : (
              <p className="text-gray-500 italic">No questions recorded</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}