'use client';

import React, { useState } from 'react';
import { CheckSquare, User, Trash2 } from 'lucide-react';
import { ActionItem } from '@/lib/types';

interface ActionItemsViewProps {
  actionItems: ActionItem[];
}

export default function ActionItemsView({ actionItems: initialItems }: ActionItemsViewProps) {
  const [items, setItems] = useState<ActionItem[]>(initialItems);

  const toggleComplete = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const completedCount = items.filter((item) => item.completed).length;
  const totalCount = items.length;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <CheckSquare className="text-orange-600" size={24} />
          Action Items
        </h2>
        <div className="text-sm text-gray-600">
          {completedCount} of {totalCount} completed
        </div>
      </div>

      {/* Progress Bar */}
      {totalCount > 0 && (
        <div className="mb-6">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-orange-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Action Items List */}
      <div className="space-y-3">
        {items.length > 0 ? (
          items.map((item) => (
            <div
              key={item.id}
              className={`bg-orange-50 border-l-4 ${
                item.completed ? 'border-green-500 bg-green-50' : 'border-orange-500'
              } rounded-lg p-4 transition-all duration-200`}
            >
              <div className="flex items-start gap-3">
                {/* Checkbox */}
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleComplete(item.id)}
                  className="mt-1 w-5 h-5 text-orange-600 rounded focus:ring-2 focus:ring-orange-500 cursor-pointer"
                />

                {/* Content */}
                <div className="flex-1">
                  <p
                    className={`text-gray-700 ${
                      item.completed ? 'line-through text-gray-500' : ''
                    }`}
                  >
                    {item.task}
                  </p>
                  {item.owner && (
                    <div className="flex items-center gap-1 mt-2 text-sm text-gray-600">
                      <User size={14} />
                      <span className="font-medium">{item.owner}</span>
                    </div>
                  )}
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => deleteItem(item.id)}
                  className="text-red-500 hover:text-red-700 transition-colors p-1"
                  title="Delete action item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <CheckSquare className="mx-auto text-gray-300 mb-3" size={48} />
            <p className="text-gray-400 italic">No action items identified in this meeting.</p>
          </div>
        )}
      </div>

      {/* Summary Card */}
      {totalCount > 0 && (
        <div className="mt-6 bg-gradient-to-r from-orange-100 to-amber-100 rounded-lg p-4">
          <div className="flex items-center justify-around text-center">
            <div>
              <p className="text-2xl font-bold text-orange-600">{totalCount}</p>
              <p className="text-sm text-gray-600">Total Tasks</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">{completedCount}</p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">{totalCount - completedCount}</p>
              <p className="text-sm text-gray-600">Pending</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}