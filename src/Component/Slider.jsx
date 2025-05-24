import React from 'react';
import { Fade } from 'react-awesome-reveal';

const Slider = () => {
    return (
        <div className="carousel w-full max-h-screen mb-24">

            <div id="slide1" className="carousel-item relative w-full">
                <div className='lg:p-26 md:p-14 py-8 space-y-5 md:space-y-0 md:flex justify-center items-center rounded-b-xl bg-red-300'>
                    <div>
                        <Fade direction='left' triggerOnce={true}>
                            <h1 className='text-center md:text-left text-3xl md:text-4xl font-bold lg:text-5xl mb-2'>Free<span className='text-red-500'>lancify</span></h1>
                        <p className='text-base-400 text-sm text-center md:text-left md:text-base mb-8 md:mb-0'>Connect with top talent, find the perfect skills, and bring your projects to life seamlessly with Freelancify.</p>
                        </Fade>
                    </div>
                    <Fade direction='right' triggerOnce={true}>
                        <div>
                            <img className='w-9/12 mx-auto rounded-xl' src="https://img.freepik.com/free-vector/telework-concept-illustration_114360-5624.jpg?ga=GA1.1.1819153903.1738087789&semt=ais_hybrid&w=740" alt="" />
                        </div>
                    </Fade>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide4" className="btn btn-circle">❮</a>
                    <a href="#slide2" className="btn btn-circle">❯</a>
                </div>
            </div>

            <div id="slide2" className="carousel-item relative w-full">
                <div className='lg:p-26 md:p-14 py-8 space-y-5 md:space-y-0 md:flex justify-center items-center rounded-b-xl bg-sky-300'>
                    <div>
                        <h1 className='text-center md:text-left text-3xl md:text-4xl font-bold lg:text-5xl mb-2'>Web <span className='text-sky-500'>Development</span></h1>
                        <p className='text-base-400 text-sm text-center md:text-left md:text-base mb-8 md:mb-0'>Crafting digital experiences, web development builds interactive sites and applications for the modern internet user.</p>
                    </div>
                    <div>
                        <img className='w-9/12 mx-auto rounded-xl' src="https://img.freepik.com/premium-vector/application-programming-interface_773186-1533.jpg?ga=GA1.1.1819153903.1738087789&semt=ais_hybrid&w=740" alt="" />
                    </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide1" className="btn btn-circle">❮</a>
                    <a href="#slide3" className="btn btn-circle">❯</a>
                </div>
            </div>

            <div id="slide3" className="carousel-item relative w-full">
                <div className='lg:p-26 md:p-14 py-8 space-y-5 md:space-y-0 md:flex justify-center items-center rounded-b-xl bg-green-300'>
                    <div>
                        <h1 className='text-center md:text-left text-3xl md:text-4xl font-bold lg:text-5xl mb-2'>UI/UX <span className='text-green-500'>Design</span></h1>
                        <p className='text-base-400 text-sm text-center md:text-left md:text-base mb-8 md:mb-0'>UI/UX design crafts intuitive and visually appealing digital interfaces, enhancing user satisfaction and achieving business goals effectively.</p>
                    </div>
                    <div>
                        <img className='w-9/12 md:w-10/12 mx-auto rounded-xl' src="https://img.freepik.com/free-vector/mobile-ui-ux-concept-illustration_114360-11217.jpg?ga=GA1.1.1819153903.1738087789&semt=ais_hybrid&w=740" alt="" />
                    </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide2" className="btn btn-circle">❮</a>
                    <a href="#slide4" className="btn btn-circle">❯</a>
                </div>
            </div>

            <div id="slide4" className="carousel-item relative w-full">
                <div className='lg:p-26 md:p-14 py-8 space-y-5 md:space-y-0 md:flex justify-center items-center rounded-b-xl bg-purple-300'>
                    <div>
                        <h1 className='text-center md:text-left text-3xl md:text-4xl font-bold lg:text-5xl mb-2'>Digital <span className='text-purple-500'>Marketing</span></h1>
                        <p className='text-base-400 text-sm text-center md:text-left md:text-base mb-8 md:mb-0'>Digital marketing strategically promotes products and services online, leveraging various channels to reach and engage target audiences effectively.</p>
                    </div>
                    <div>
                        <img className='w-9/12 md:w-11/12 mx-auto rounded-xl' src="https://img.freepik.com/free-vector/concumers-with-devices-get-targeted-ads-messages-multi-device-targeting-reaching-audience-cross-device-marketing-concept-white-background-bright-vibrant-violet-isolated-illustration_335657-321.jpg?ga=GA1.1.1819153903.1738087789&semt=ais_hybrid&w=740" alt="" />
                    </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide3" className="btn btn-circle">❮</a>
                    <a href="#slide1" className="btn btn-circle">❯</a>
                </div>
            </div>
        </div>
    );
};

export default Slider;