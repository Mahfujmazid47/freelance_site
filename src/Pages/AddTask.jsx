import React, { useContext } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import Swal from 'sweetalert2';
import { Fade } from 'react-awesome-reveal';

const AddTask = () => {
    const { user } = useContext(AuthContext);

    const handleAddTask = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newTask = Object.fromEntries(formData.entries());
        const newTaskWithBid = {
            ...newTask,
            bidCount: 0,
        }
        console.log(newTaskWithBid)

        // form.reset();
        // const category = form.category.value;
        // console.log(category) 

        // send task data to the db 
        fetch('https://b11a10-freelance-server-side.vercel.app/tasks', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newTaskWithBid)
        })
            .then(res => res.json())
            .then(data => {
                
                if (data.insertedId) {
                    Swal.fire({
                        position: "center",
                        icon: "success",
                        title: "Task Added Successfully",
                        showConfirmButton: false,
                        timer: 2000
                    });
                    // console.log('Task Added Successfully', data);
                    form.reset();
                }
            })

    }

    return (
        <div className='max-w-7xl mx-auto py-20 lg:py-28 h-fit'>

            <Fade direction='down' triggerOnce={true}>
                <h1 className='text-center text-3xl md:text-4xl lg:text-5xl font-bold md:mb-7 mb-5'>Add   <span className='text-red-400'>Tasks</span></h1>
            </Fade>

            <Fade direction='up' triggerOnce={true}>
                <form onSubmit={handleAddTask} className='bg-base-200 p-3 md:p-10 rounded-lg'>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
                    {/* fieldset - 1 */}
                    <fieldset className="fieldset bg-base-200 rounded-box p-4">

                        <label className="label">Task Title</label>
                        <input type="text" name='title' className="input w-full" placeholder="Enter Task Title" />
                    </fieldset>
                    {/* fieldset - 2 */}
                    <fieldset className="fieldset bg-base-200 rounded-box p-4">

                        {/* <label className="label">Quantity</label>
                        <input type="text" name='quantity' className="input w-full" placeholder="Enter Quantity Name" /> */}

                        <label className="label">Category</label>
                        <select defaultValue="Pick a color" className="select w-full" name='category' >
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
                        <input type="date" name='deadline' className="input w-full" placeholder="Enter Deadline" />
                    </fieldset>
                    {/* fieldset - 1 */}
                    <fieldset className="fieldset bg-base-200 rounded-box p-4">

                        <label className="label">Budget</label>
                        <input type="text" name='budget' className="input w-full" placeholder="Enter Budget" />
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
                    <input type="text" name='description' className="input w-full" placeholder="Enter Description about Task" />
                </fieldset>


                <div className='px-4'>
                    <input className='btn w-full bg-red-400 text-white md:px-4 transition-all hover:font-semibold hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg text-lg' type="submit" value="Add Task" />
                </div>
            </form>
            </Fade>
        </div>
    );
};

export default AddTask;