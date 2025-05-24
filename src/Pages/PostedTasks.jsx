import React, { useContext, useEffect, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import Loading from '../Component/Loading';
import PostedTaskCard from '../Component/PostedTaskCard';
import { Fade } from 'react-awesome-reveal';

const MyPostedTasks = () => {
    const { user } = useContext(AuthContext)
    const tasks = useLoaderData();
    const [myTask, setMyTask] = useState([]);



    useEffect(() => {
        const refinedTasks = tasks.filter(task => user.email == task.email);
        setMyTask(refinedTasks);
    }, [tasks, user]);



    if (!myTask) {
        return <Loading></Loading>
    };

    if (myTask.length == '0') {
        return (
            <Fade direction='up' triggerOnce={true}>
                <div className='max-w-7xl mx-auto text-center py-60 flex items-center justify-center'>
                    <div className='space-y-3'>
                        <h1 className='text-red-400 text-2xl font-bold'>You don't Add a Task yet.</h1>
                        <p className=''>Please Add a Task</p>

                        <Link className='p-2 text-white rounded  bg-red-400 md:px-4 transition-all font-semibold  hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg' to="/addTask">Go to Add Task</Link>
                    </div>
                </div>
            </Fade>
        )
    }

    // console.log(myTask)

    return (
        <div className='max-w-7xl mx-auto lg:py-20 md:py-14 py-10'>
            <div className="overflow-x-auto">
                <div>
                    <Fade direction='left' triggerOnce={true}>
                        <h1 className='text-center text-3xl md:text-4xl lg:text-5xl font-bold md:mb-12 mb-5'>My Posted   <span className='text-red-400'>Tasks</span></h1>
                    </Fade>
                </div>

                <Fade direction='right' triggerOnce={true}>
                    <div className="overflow-x-auto border-r border-l border-b border-base-300 shadow-sm">
                        <table className="table w-full min-w-[800px]">
                            {/* head */}
                            <thead>
                                <tr>
                                    <th>

                                    </th>
                                    <th>Title</th>
                                    <th>budget</th>
                                    <th>Deadline</th>
                                    <th>Email</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* row 1 */}
                                {
                                    myTask.map((task, index) => <PostedTaskCard
                                        key={task._id}
                                        task={task}
                                        index={index}
                                        setMyTask={setMyTask}
                                        myTask={myTask}
                                    ></PostedTaskCard>)
                                }

                            </tbody>

                        </table>
                    </div>
                </Fade>
            </div>
        </div>
    );
};

export default MyPostedTasks;