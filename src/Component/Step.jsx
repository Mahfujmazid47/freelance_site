import React from 'react';
import { Fade } from 'react-awesome-reveal';

const Step = () => {
    return (
        <div className=' py-24 md:py-30'>
            <div className="px-4 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-8 lg:py-20">

                <div>
                    <Fade direction='up' triggerOnce={true}>
                        <h1 className='text-center text-3xl md:text-4xl lg:text-5xl font-bold md:mb-12 mb-10'>Steps to <span className='text-red-400'>Follow</span></h1>
                    </Fade>
                </div>

                <div className="grid gap-6 row-gap-10 lg:grid-cols-2">
                    {/* Steps Section */}
                    <Fade direction='left' triggerOnce={true}>
                        <div className="lg:py-6 lg:pr-16">
                            {/* Step 1 */}
                            <div className="flex">
                                <div className="flex flex-col items-center mr-4">
                                    <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                                        <svg className="w-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                            <line x1="12" y1="2" x2="12" y2="22" />
                                            <polyline points="19,15 12,22 5,15" />
                                        </svg>
                                    </div>
                                    <div className="w-px h-full bg-gray-300" />
                                </div>
                                <div className="pt-1 pb-8">
                                    <p className="mb-2 text-lg font-bold text-red-400">Step 1: Explore Featured Tasks</p>
                                    <p className="">
                                        Review the top featured freelance tasks, including deadlines, budgets, and client expectations.
                                    </p>
                                </div>
                            </div>

                            {/* Step 2 */}
                            <div className="flex">
                                <div className="flex flex-col items-center mr-4">
                                    <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                                        <svg className="w-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                            <line x1="12" y1="2" x2="12" y2="22" />
                                            <polyline points="19,15 12,22 5,15" />
                                        </svg>
                                    </div>
                                    <div className="w-px h-full bg-gray-300" />
                                </div>
                                <div className="pt-1 pb-8">
                                    <p className="mb-2 text-lg font-bold text-red-400">Step 2: Apply or Accept Task</p>
                                    <p className="">
                                        Choose the task that suits you and either apply with a proposal or accept the task directly if allowed.
                                    </p>
                                </div>
                            </div>

                            {/* Step 3 */}
                            <div className="flex">
                                <div className="flex flex-col items-center mr-4">
                                    <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                                        <svg className="w-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                            <line x1="12" y1="2" x2="12" y2="22" />
                                            <polyline points="19,15 12,22 5,15" />
                                        </svg>
                                    </div>
                                    <div className="w-px h-full bg-gray-300" />
                                </div>
                                <div className="pt-1 pb-8">
                                    <p className="mb-2 text-lg font-bold text-red-400">Step 3: Complete the Task</p>
                                    <p className="">
                                        Finish the task professionally and on time, maintaining the client's quality standards.
                                    </p>
                                </div>
                            </div>

                            {/* Step 4 */}
                            <div className="flex">
                                <div className="flex flex-col items-center mr-4">
                                    <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                                        <svg className="w-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                            <line x1="12" y1="2" x2="12" y2="22" />
                                            <polyline points="19,15 12,22 5,15" />
                                        </svg>
                                    </div>
                                    <div className="w-px h-full bg-gray-300" />
                                </div>
                                <div className="pt-1 pb-8">
                                    <p className="mb-2 text-lg font-bold text-red-400">Step 4: Submit and Get Reviewed</p>
                                    <p className="">
                                        Submit your completed task to the client for approval. Positive reviews help boost your profile.
                                    </p>
                                </div>
                            </div>

                            {/* Success */}
                            <div className="flex">
                                <div className="flex flex-col items-center mr-4">
                                    <div className="flex items-center justify-center w-10 h-10 border rounded-full">
                                        <svg className="w-6" stroke="currentColor" viewBox="0 0 24 24">
                                            <polyline fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" points="6,12 10,16 18,8" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="pt-1">
                                    <p className="mb-2 text-lg font-bold text-red-400">Success</p>
                                    <p className="">
                                        Earn money, build your reputation, and unlock more high-paying freelance opportunities.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Fade>

                    {/* Image Section */}
                    <Fade className='relative' direction='right' triggerOnce={true}>
                        <div className="">
                            <img
                                className="inset-0 my-auto md:w-7/12 mx-auto lg:w-full rounded lg:absolute"
                                src="https://img.freepik.com/premium-vector/image-is-flat-digital-illustration-featuring-vector-illustration_1249925-11254.jpg?ga=GA1.1.1819153903.1738087789&semt=ais_hybrid&w=740"
                                alt="Freelancer working"
                            />
                        </div>
                    </Fade>
                </div>
            </div>
        </div>
    );
};

export default Step;