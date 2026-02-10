'use client';

import { useState, useEffect } from 'react';
import { HabitList } from '@/components/HabitList';
import { AddHabitForm } from '@/components/AddHabitForm';
import { Habit } from '@/types';

export default function Home() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('habits');
    if (stored) {
      setHabits(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  const addHabit = (name: string, reminderTime?: string) => {
    const newHabit: Habit = {
      id: Date.now().toString(),
      name,
      completedDates: [],
      createdAt: new Date().toISOString(),
      reminderTime,
    };
    setHabits([...habits, newHabit]);
    setShowAddForm(false);
  };

  const toggleHabit = (id: string, date: string) => {
    setHabits(habits.map(habit => {
      if (habit.id === id) {
        const completedDates = habit.completedDates.includes(date)
          ? habit.completedDates.filter(d => d !== date)
          : [...habit.completedDates, date];
        return { ...habit, completedDates };
      }
      return habit;
    }));
  };

  const deleteHabit = (id: string) => {
    setHabits(habits.filter(habit => habit.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 pb-20">
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Habit Tracker</h1>
          <p className="text-gray-600">Build streaks and stay consistent</p>
        </div>

        {showAddForm ? (
          <AddHabitForm
            onAdd={addHabit}
            onCancel={() => setShowAddForm(false)}
          />
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full mb-6 py-4 bg-white rounded-2xl shadow-sm border-2 border-dashed border-gray-300 text-gray-600 hover:border-purple-400 hover:text-purple-600 transition-colors font-medium"
          >
            + Add New Habit
          </button>
        )}

        <HabitList
          habits={habits}
          onToggle={toggleHabit}
          onDelete={deleteHabit}
        />
      </div>
    </div>
  );
}
