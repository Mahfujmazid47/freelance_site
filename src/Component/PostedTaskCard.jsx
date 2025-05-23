import React from 'react';
import { FaEye } from 'react-icons/fa';
import { MdDelete, MdModeEdit } from 'react-icons/md';
import { Link } from 'react-router';

const PostedTaskCard = ({task, index}) => {

   const {_id} = task;
    const handleDelete = () => {
        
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
                    <Link to={`/coffee/${_id}`}>
                        <button className="btn rounded-sm join-item text-white bg-[#D2B48C] md:px-4 transition-all hover:font-semibold hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg">Bids:1</button>
                    </Link>
                    <Link to={`/UpdateCoffee/${_id}`}>
                        <button className="btn rounded-sm join-item text-white bg-black md:px-4 transition-all hover:font-semibold hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg">Update</button>
                    </Link>
                    <button onClick={() => handleDelete(_id)} className="btn rounded-sm join-item text-white bg-red-400 md:px-4 transition-all hover:font-semibold hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg">Delete</button>
                </div>
            </th>
        </tr>
    );
};

export default PostedTaskCard;