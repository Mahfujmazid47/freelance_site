import React from 'react';
import Slider from '../Component/Slider';
import FeaturedTasks from '../Component/FeaturedTasks';
import Step from '../Component/Step';
import Stats from '../Component/Stats';
import { useLoaderData } from 'react-router';
import { Fade } from 'react-awesome-reveal';

const Home = () => {
    const tasks = useLoaderData();
    const sortedTasks = tasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    // const featuredTasks = sortedTasks.slice(0,6);
    return (
        <div>

            {/* Slider  */}
            <div>
                <Slider></Slider>
            </div>

            {/* Featured Tasks Section */}
            <section className='max-w-7xl mx-auto lg:pt-30'>
                <div>
                    <Fade direction='up' triggerOnce={true}>
                        <h1 className='text-center text-3xl md:text-4xl lg:text-5xl font-bold md:mb-12 mb-5'>Featured   <span className='text-red-400'>Tasks</span></h1>
                    </Fade>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                    {
                        sortedTasks.map(task => <FeaturedTasks
                            key={task._id}
                            task={task}
                        ></FeaturedTasks>)
                    }
                </div>
            </section>

            {/* steps section */}
            <section>
                <Step></Step>
            </section>

            {/* Stats Section  */}
            <section>
                <Stats></Stats>
            </section>
        </div>
    );
};

export default Home;