import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import Swal from 'sweetalert2';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Login = () => {
    const { logIn, setUser } = useContext(AuthContext);
    const [errorMessage, setErrorMessage] = useState('');
    const [isVisible, setIsVisible] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    // console.log(location)

    const handleSubmit = e => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        // console.log(email,password)
        setErrorMessage('')

        logIn(email, password)
            .then(result => {
                const user = result.user;
                // console.log(user);
                navigate(`${location.state ? location.state : '/'}`)
                Swal.fire({
                    position: "center",
                    icon: "success",
                    title: "Login Successful",
                    showConfirmButton: false,
                    timer: 1500
                });
                setUser(user);

            })
            .catch(error => {
                setErrorMessage(error.code)
            })
    };

    const handleIsVisible = () => {
        setIsVisible(!isVisible);
    }

    return (
        <div className='flex justify-center items-center py-56 h-screen'>
            <div className="card bg-base-100 mx-auto w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <h1 className="text-center mb-4 text-red-400 text-5xl font-bold">Login now!</h1>
                    <form onSubmit={handleSubmit} className="fieldset">

                        {/* Email  */}
                        <label className="label">Email</label>
                        <input type="email" name='email' className="input mb-4" placeholder="Email" />

                        <div className='relative'>
                            {/* Password  */}
                            <label className="label">Password</label>
                            <input type={isVisible ? "text" : "password"} name='password' className="input" placeholder="Password" />

                            <button onClick={handleIsVisible} 
                            type='button'
                            className='absolute top-1/2 right-7 cursor-pointer'
                            >
                                {isVisible ? <FaEye size={18} /> : <FaEyeSlash size={18} />}
                                </button>
                        </div>

                        <p className='font-semibold text-red-500'>{errorMessage}</p>

                        <div><a className="link link-hover">Forgot password?</a></div>

                        <button className="btn mt-4 bg-red-400 text-white md:px-4 transition-all hover:font-semibold hover:rounded hover:duration-300 hover:ease-in-out hover:transform hover:scale-105 active:scale-95 hover:shadow-lg">Login</button>

                        <p className='text-center mt-4'>New to this website? Please <Link className='text-red-400 underline font-bold' to="/register">Register</Link></p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;