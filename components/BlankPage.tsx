
import React from 'react';
import { type TaskData } from './ui';
import { MapsHeader, MapsSidebar, MapsMainContent, MapsRightSidebar } from './maps';

// --- MOCK DATA ---
const sidebarNavItems = [
  { label: 'This week', active: true },
  { label: 'Acdnocatiov', active: false },
  { label: 'Achinatory', active: false },
  { label: 'Tastatorve', active: false },
  { label: 'Toroctinnes', active: false },
  { label: 'Thu Coumetoy', active: false },
];

const tasksData: TaskData[] = [
    { id: 1, number: 3, title: 'Uqgèctc', subtitle: 'Prolde Płeichu', details: '51m 2lc - 2343', color: 'task-yellow', dot: 'bg-gray-400' },
    { id: 2, number: 12, title: 'Casiietacte', subtitle: 'Cojuste Ectogne', details: '7lol ∂б', color: 'task-gray', dot: 'bg-gray-400' },
    { id: 3, number: 3, title: 'Arshleenise', subtitle: 'Pegned Stthwen', details: 'Sen-s0 7o ð', color: 'task-pink', dot: 'bg-gray-400' },
    { id: 4, number: 4, title: 'Toṉol', subtitle: 'Corṡla Progiion', details: '7U3 40.', color: 'task-gray', dot: 'bg-gray-400' },
    { id: 5, number: 'ᴕ', title: 'Zol eingratee', subtitle: 'Seətle Prvaek', details: '5 lm 21- -167.2', color: 'task-green', dot: 'bg-gray-400' },
    { id: 6, number: 'ᴕ', title: 'ZoLoaal Caotry', subtitle: 'Boriito Proosty', details: 'Sun Γor∑∂', color: 'accent-primary', dot: 'bg-gray-400' },
];

const BlankPage: React.FC = () => {
  const consistencyStreak = 8;

  return (
    <section className="w-full animate-fade-in-up">
      <div className="mx-auto max-w-[95rem] px-2 sm:px-4 md:px-6 lg:px-8">
        {/* Top Header Section */}
        <MapsHeader consistencyStreak={consistencyStreak} />

        {/* Divider */}
        <div className="border-t border-light-secondary my-4"></div>

        {/* --- THREE COLUMN LAYOUT --- */}
        <div className="grid grid-cols-12 gap-8 py-8">
          <MapsSidebar navItems={sidebarNavItems} />
          <MapsMainContent tasks={tasksData} />
          <MapsRightSidebar />
        </div>
      </div>
    </section>
  );
};

export default BlankPage;