import React from 'react';
import TaskCard from './TaskCard';
import { Link } from 'react-router';
import { Fade } from 'react-awesome-reveal';

const FeaturedTasks = ({ task }) => {
    return (
        <div>
            <Fade direction='up' triggerOnce={true}>
                <div className="card bg-base-100 card-lg shadow-sm">
                    <div className="card-body">
                        <h2 className="card-title text-red-400">{task.title}</h2>
                        <p>{task.category}</p>
                        <p>Deadline:  {task.deadline}</p>
                        <div className="justify-end card-actions">
                            <Link to={`/taskDetails/${task._id}`}>
                                <button className="btn bg-red-400 text-white md:px-4 transition-all hover:font-semibold hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg">See Details</button>
                            </Link>
                        </div>
                    </div>
                </div>
            </Fade>
        </div>
    );
};

export default FeaturedTasks;