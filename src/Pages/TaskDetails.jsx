import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import Loading from '../Component/Loading';
import { Fade } from 'react-awesome-reveal';
import Swal from 'sweetalert2';

const TaskDetails = () => {

    const taskDetails = useLoaderData();
    const [bid, setBid] = useState(taskDetails.bidCount);
    // console.log(bid);

    const handleBidCount = () => {
        setBid(prevBid => {
            const updatedBid = prevBid + 1;


            // send bid to DB 
            fetch(`https://b11a10-freelance-server-side.vercel.app/tasks/${taskDetails._id}`, {
                method: "PATCH",
                headers: {
                    'content-type': 'application/json'
                },
                body: JSON.stringify({ bidCount: updatedBid })
            })
                .then(res => res.json())
                .then(data => {
                    
                    if (data.matchedCount) {
                        Swal.fire({
                            position: "center",
                            icon: "success",
                            title: "You Bid For This Task!",
                            showConfirmButton: false,
                            timer: 1500
                        });
                        // console.log('after update bid', data);
                    }
                })
            return updatedBid;
        });

    };

    if (!taskDetails) {
        return <Loading></Loading>
    }

    // console.log(taskDetails)
    return (
        <div className='lg:py-24 md:py-18 py-14'>

            <Fade direction='down' triggerOnce={true}>
                <h1 className='text-center text-3xl md:text-4xl lg:text-5xl font-bold md:mb-7 mb-5'>
                    Task <span className='text-red-400'>Details</span>
                </h1>
            </Fade>

            <Fade direction='up' triggerOnce={true}>
                <div className="card bg-base-100 card-lg shadow-sm max-w-4xl mx-auto">
                    <div className="card-body space-y-3">

                        <p className="flex-1 text-left md:text-center mb-7">
                            You bid for <span className="font-semibold text-xl text-red-400">{bid}</span> opportunities.
                        </p>

                        <h2 className="card-title text-red-400 text-2xl flex-1">{taskDetails.title}</h2>



                        <p><span className="font-semibold text-red-400">Category:</span> {taskDetails.category}</p>
                        <p><span className="font-semibold text-red-400">Deadline:</span> {taskDetails.deadline}</p>
                        <p><span className="font-semibold text-red-400">Budget:</span> {taskDetails.budget}</p>
                        <p><span className="font-semibold text-red-400">Client Name:</span> {taskDetails.name}</p>
                        <p><span className="font-semibold text-red-400">Client Email:</span> {taskDetails.email}</p>
                        <p><span className="font-semibold text-red-400">Description:</span> {taskDetails.description}</p>

                        <div className="card-actions mt-4">
                            <button onClick={handleBidCount} className="btn text-white bg-red-400 md:px-4 transition-all hover:font-semibold hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg">Bid for Task</button>
                        </div>
                    </div>
                </div>
            </Fade>
        </div>
    );
};

export default TaskDetails;