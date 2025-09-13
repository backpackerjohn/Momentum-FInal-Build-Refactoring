
import React from 'react';
import { ActionCard, TaskCard, type TaskData } from '../ui';
import { PlusIcon, CategoryIcon, SearchIcon } from '../icons';

interface MapsMainContentProps {
    tasks: TaskData[];
}

export const MapsMainContent: React.FC<MapsMainContentProps> = ({ tasks }) => {
    return (
        <main className="col-span-7">
            {/* UPDATED CARDS SECTION */}
            <div className="grid grid-cols-3 gap-6 mb-8">
                <ActionCard title="Add New Task" bgColor="bg-dark-primary" textColor="text-text-on-dark" icon={<PlusIcon />} />
                <ActionCard title="Categories" bgColor="bg-accent-primary" textColor="text-text-on-dark" icon={<CategoryIcon />} />
                <ActionCard title="Search Task" bgColor="bg-secondary-primary" textColor="text-text-on-light-primary" icon={<SearchIcon />} />
            </div>
            <div className="grid grid-cols-1 gap-6">
                {tasks.map(task => <TaskCard key={task.id} task={task} />)}
            </div>
        </main>
    );
};
