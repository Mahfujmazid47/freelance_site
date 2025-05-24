import React from 'react';
import { FaEye } from 'react-icons/fa';
import { MdDelete, MdModeEdit } from 'react-icons/md';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const PostedTaskCard = ({ task, index, setMyTask, myTask }) => {

    // console.log(myTask);
console.log(task.bidCount)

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

    const handleModal = (id) =>{
        document.getElementById(`my_modal_${id}`).showModal()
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

                    
                    {/* Modal  */}
                    <button className="btn rounded-sm join-item text-white bg-sky-400 md:px-4 transition-all hover:font-semibold hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg" onClick={() =>handleModal(task._id)}>Bids</button>
                    <dialog id={`my_modal_${task._id}`} className="modal modal-bottom sm:modal-middle">
                        <div className="modal-box">
                            
                            <p className="py-4">Bids for this task : <span className='text-2xl text-red-400'>{task.bidCount}</span> </p>
                            <div className="modal-action">
                                <form method="dialog">
                                    {/* if there is a button in form, it will close the modal */}
                                    <button className="btn">Close</button>
                                </form>
                            </div>
                        </div>
                    </dialog>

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