import React from 'react';
import { useLoaderData } from 'react-router';
import Loading from '../Component/Loading';
import { Fade } from 'react-awesome-reveal';

const TaskDetails = () => {

    // const [taskDetails, setTaskDetails] = useState(null);
    // const { id } = useParams();
    const taskDetails = useLoaderData();
    console.log(taskDetails);

    // useEffect(() => {
    //     const clickedTask = tasks.find(task => task._id == id);
    //     setTaskDetails(clickedTask);
    // }, [id, tasks]);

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
                        You bid for <span className="font-semibold text-xl text-red-400">bidsCount</span> opportunities.
                    </p>

                    <h2 className="card-title text-red-400 text-2xl flex-1">{taskDetails.title}</h2>



                    <p><span className="font-semibold text-red-400">Category:</span> {taskDetails.category}</p>
                    <p><span className="font-semibold text-red-400">Deadline:</span> {taskDetails.deadline}</p>
                    <p><span className="font-semibold text-red-400">Budget:</span> {taskDetails.budget}</p>
                    <p><span className="font-semibold text-red-400">Client Name:</span> {taskDetails.name}</p>
                    <p><span className="font-semibold text-red-400">Client Email:</span> {taskDetails.email}</p>
                    <p><span className="font-semibold text-red-400">Description:</span> {taskDetails.description}</p>

                    <div className="card-actions mt-4">
                        <button className="btn text-white bg-red-400 md:px-4 transition-all hover:font-semibold hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg">Bid for Task</button>
                    </div>
                </div>
            </div>
            </Fade>
        </div>
    );
};

export default TaskDetails;