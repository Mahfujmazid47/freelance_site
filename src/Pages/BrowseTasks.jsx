import React from 'react';
import { useLoaderData } from 'react-router';
import TaskCard from '../Component/TaskCard';

const BrowseTasks = () => {
    const tasks = useLoaderData();
    // console.log(tasks)
    const sortedTasks = tasks.sort((a,b) => new Date(a.deadline) - new Date(b.deadline));
    return (
        <div className='max-w-7xl mx-auto my-16 md:my-24'>

            <h1 className='text-center text-3xl md:text-4xl lg:text-5xl font-bold md:mb-7 mb-5'>All <span className='text-red-400'>Tasks</span></h1>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {
                    sortedTasks.map(task => <TaskCard 
                        key={task._id}
                        task={task}
                        ></TaskCard>)
                }
            </div>
        </div>
    );
};

export default BrowseTasks;