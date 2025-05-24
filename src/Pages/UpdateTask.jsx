import React, { use } from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import Swal from 'sweetalert2';
import { Fade } from 'react-awesome-reveal';

const UpdateTask = () => {
    const { user } = use(AuthContext);
    const singleTask = useLoaderData();
    // console.log(singleTask);
    const { _id, title, description, deadline, category, budget } = singleTask;

    const handleUpdateTask = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedTask = Object.fromEntries(formData.entries());
        // console.log(updatedTask);

        // send Updated Task to DB
        fetch(`https://b11a10-freelance-server-side.vercel.app/tasks/${_id}`, {
            method: "PUT",
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedTask)
        })
            .then(res => res.json())
            .then(data => {

                if (data.modifiedCount) {
                    Swal.fire({
                        position: "center",
                        icon: "success",
                        title: "Task Updated Successfully.",
                        showConfirmButton: false,
                        timer: 2000
                    });
                    // console.log("after Update", data);
                }
            })
    }

    if (!singleTask) {
        return <Loading></Loading>
    }

    return (
        <div className='max-w-7xl mx-auto py-20 lg:py-28 h-fit'>

            <Fade direction='down' triggerOnce={true}>
                <h1 className='text-center text-3xl md:text-4xl lg:text-5xl font-bold md:mb-7 mb-5'>Update   <span className='text-red-400'>Tasks</span></h1>
            </Fade>

            <Fade direction='up' triggerOnce={true}>
                <form onSubmit={handleUpdateTask} className='bg-base-200 p-3 md:p-10 rounded-lg'>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
                        {/* fieldset - 1 */}
                        <fieldset className="fieldset bg-base-200 rounded-box p-4">

                            <label className="label">Task Title</label>
                            <input type="text" name='title' className="input w-full" placeholder="Enter Task Title" defaultValue={title} />
                        </fieldset>
                        {/* fieldset - 2 */}
                        <fieldset className="fieldset bg-base-200 rounded-box p-4">

                            {/* <label className="label">Quantity</label>
                        <input type="text" name='quantity' className="input w-full" placeholder="Enter Quantity Name" /> */}

                            <label className="label">Category</label>
                            <select defaultValue={category} className="select w-full" name='category'  >
                                <option>Pick a Category</option>
                                <option> Web Development</option>
                                <option>Design</option>
                                <option>Writing</option>
                                <option>Video Editing</option>
                                <option>Digital Marketing</option>
                            </select>
                        </fieldset>
                        {/* fieldset - 1 */}
                        <fieldset className="fieldset bg-base-200 rounded-box p-4">

                            <label className="label">Deadline</label>
                            <input type="date" name='deadline' className="input w-full" defaultValue={deadline} placeholder="Enter Deadline" />
                        </fieldset>
                        {/* fieldset - 1 */}
                        <fieldset className="fieldset bg-base-200 rounded-box p-4">

                            <label className="label">Budget</label>
                            <input type="text" name='budget' className="input w-full" defaultValue={budget} placeholder="Enter Budget" />
                        </fieldset>

                        {/* fieldset - 1 */}
                        <fieldset className="fieldset bg-base-200 rounded-box p-4">

                            <label className="label">User Email</label>
                            <input type="email" name='email' className="input w-full" value={user.email} />
                        </fieldset>

                        {/* fieldset - 1 */}
                        <fieldset className="fieldset bg-base-200 rounded-box p-4">

                            <label className="label">User Name</label>
                            <input type="text" name='name' className="input w-full" value={user.displayName} />
                        </fieldset>


                    </div>

                    {/* fieldset - 1 */}
                    <fieldset className="fieldset w-full bg-base-200 rounded-box p-4 pb-7">

                        <label className="label">Description</label>
                        <input type="text" name='description' className="input w-full" defaultValue={description} placeholder="Enter Description about Task" />
                    </fieldset>


                    <div className='px-4'>
                        <input className='btn w-full bg-red-400 text-white md:px-4 transition-all hover:font-semibold hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg text-lg' type="submit" value="Update Task" />
                    </div>
                </form>
            </Fade>
        </div>
    );
};

export default UpdateTask;