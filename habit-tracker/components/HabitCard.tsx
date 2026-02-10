'use client';

import { Habit } from '@/types';
import { calculateStreak, getLastSevenDays } from '@/utils/dateUtils';
import { useState } from 'react';

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string, date: string) => void;
  onDelete: (id: string) => void;
}

export function HabitCard({ habit, onToggle, onDelete }: HabitCardProps) {
  const [showDelete, setShowDelete] = useState(false);
  const today = new Date().toISOString().split('T')[0];
  const isCompletedToday = habit.completedDates.includes(today);
  const streak = calculateStreak(habit.completedDates);
  const lastSevenDays = getLastSevenDays();

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{habit.name}</h3>
          {habit.reminderTime && (
            <p className="text-sm text-gray-500 flex items-center gap-1">
              <span>🔔</span> {habit.reminderTime}
            </p>
          )}
        </div>
        <button
          onClick={() => setShowDelete(!showDelete)}
          className="text-gray-400 hover:text-red-500 transition-colors p-1"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      {showDelete && (
        <div className="mb-4 p-3 bg-red-50 rounded-lg">
          <p className="text-sm text-red-800 mb-2">Delete this habit?</p>
          <div className="flex gap-2">
            <button
              onClick={() => onDelete(habit.id)}
              className="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700"
            >
              Delete
            </button>
            <button
              onClick={() => setShowDelete(false)}
              className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🔥</span>
          <div>
            <div className="text-2xl font-bold text-orange-600">{streak}</div>
            <div className="text-xs text-gray-500">day streak</div>
          </div>
        </div>
        <div className="flex-1" />
        <button
          onClick={() => onToggle(habit.id, today)}
          className={`px-6 py-3 rounded-xl font-semibold transition-all ${
            isCompletedToday
              ? 'bg-green-500 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {isCompletedToday ? '✓ Done' : 'Mark Done'}
        </button>
      </div>

      <div className="flex gap-2">
        {lastSevenDays.map(date => {
          const isCompleted = habit.completedDates.includes(date.value);
          return (
            <button
              key={date.value}
              onClick={() => onToggle(habit.id, date.value)}
              className={`flex-1 rounded-lg p-2 transition-all ${
                isCompleted
                  ? 'bg-green-100 border-2 border-green-500'
                  : 'bg-gray-50 border-2 border-gray-200'
              }`}
            >
              <div className="text-xs text-gray-600 font-medium">{date.label}</div>
              <div className="text-lg mt-1">
                {isCompleted ? '✓' : '○'}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
