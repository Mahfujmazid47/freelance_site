import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import Swal from 'sweetalert2';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Register = () => {
    const { createUser, updateUserProfile, setUser } = useContext(AuthContext);
    const [errorMessage, setErrorMessage] = useState('');
    const [isVisible, setIsVisible] = useState();
    const navigate = useNavigate();

    const handleSubmit = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const { email, password, name, photo } = Object.fromEntries(formData.entries());
        // console.log(email, password, restInfo);
        setErrorMessage('');

        if (password.length < 6) {
            setErrorMessage("Password must be at least 6 characters");
            return
        }
        else if (!/[A-Z]/.test(password)) {
            setErrorMessage("Password must contain at least one uppercase letter");
            return
        }
        else if (!/[a-z]/.test(password)) {
            setErrorMessage("Password must contain at least one Lowercase letter");
            return
        }

        createUser(email, password)
            .then(result => {
                const user = result.user;
                // console.log(user);


                updateUserProfile({ displayName: name, photoURL: photo })
                    .then(() => {
                        setUser({ ...user, displayName: name, photoURL: photo });
                        navigate('/');
                        Swal.fire({
                            position: "center",
                            icon: "success",
                            title: "Registration Successful",
                            showConfirmButton: false,
                            timer: 1500
                        });
                    })
                    .catch(error => {
                        console.log(error);
                        setUser(user);
                    })
            })
            .catch(error => {
                setErrorMessage(error.code);
            })


    };

    const handleIsVisible =() =>{
        setIsVisible(!isVisible);
    };

    return (
        <div className='flex justify-center items-center py-96 h-screen'>
            <div className="card bg-base-100 mx-auto w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <h1 className="text-center mb-4 text-red-400 text-5xl font-bold">Register now!</h1>
                    <form onSubmit={handleSubmit} className="fieldset">

                        {/* Name  */}
                        <label className="label">Name</label>
                        <input type="text" name='name' className="input mb-4" placeholder="Name" required />

                        {/* Photo URL  */}
                        <label className="label">Photo URL</label>
                        <input type="text" name='photo' className="input mb-4" placeholder="Photo URL" required />

                        {/* Email  */}
                        <label className="label">Email</label>
                        <input type="email" name='email' className="input mb-4" placeholder="Email" required />

                        {/* Password  */}
                        <div className='relative'>
                            <label className="label">Password</label>
                            <input type={isVisible ? "text" : "password"} name='password' className="input " placeholder="Password" required />

                            <button 
                            type='button'
                            className='absolute top-1/2 right-7 cursor-pointer' 
                            onClick={handleIsVisible}
                            >
                                {isVisible ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                                </button>
                        </div>

                        <p className='font-semibold text-red-500'>{errorMessage}</p>

                        <button className="btn mt-4 bg-red-400 text-white md:px-4 transition-all hover:font-semibold hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg">Register</button>

                        <p className='text-center mt-4'>Already have an account? Please <Link className='text-red-400 underline font-bold' to="/login">Login</Link></p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;