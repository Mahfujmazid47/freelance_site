import React from 'react';
import { FaEye } from 'react-icons/fa';
import { MdDelete, MdModeEdit } from 'react-icons/md';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const PostedTaskCard = ({ task, index, setMyTask, myTask }) => {

// console.log(myTask);
    

    const handleDelete = (id) => {
        // console.log(id);

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {


                // starting deleting a task 
                fetch(`https://b11a10-freelance-server-side.vercel.app/tasks/${task._id}`, {
                    method: "DELETE"
                })
                    .then(res => res.json())
                    .then(data => {
                        // console.log('after delete', data)
                        if (data.deletedCount) {

                            Swal.fire({
                                title: "Deleted!",
                                text: "Task has been deleted.",
                                icon: "success"
                            });

                            const remainingTask = myTask.filter(task => task._id !== id);
                            setMyTask(remainingTask);

                        }
                    })



            }
        });
    }

    return (
        <tr>
            <th>
                {index + 1}
            </th>
            <td>
                <div className="flex items-center gap-3">

                    <div>
                        <div className="font-bold">{task.title}</div>
                        <div className="text-sm opacity-50">{task.category}</div>
                    </div>
                </div>
            </td>
            <td>
                {task.budget}

            </td>
            <td>{task.deadline}</td>
            <td>{task.email}</td>
            <th>


                <div className="join">
                    
                        <button className="btn rounded-sm join-item text-white bg-sky-400 md:px-4 transition-all hover:font-semibold hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg">Bids: {task.bidCount}</button>
                    
                    <Link to={`/updateTask/${task._id}`}>
                        <button className="btn rounded-sm join-item text-white bg-black md:px-4 transition-all hover:font-semibold hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg">Update</button>
                    </Link>
                    <button onClick={() => handleDelete(task._id)} className="btn rounded-sm join-item text-white bg-red-400 md:px-4 transition-all hover:font-semibold hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg">Delete</button>
                </div>
            </th>
        </tr>
    );
};

export default PostedTaskCard;