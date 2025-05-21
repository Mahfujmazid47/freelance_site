import React from 'react';
import Slider from '../Component/Slider';
import FeaturedTasks from '../Component/FeaturedTasks';
import Step from '../Component/Step';
import Stats from '../Component/Stats';

const Home = () => {
    return (
        <div>

            {/* Slider  */}
            <div>
                <Slider></Slider>
            </div>

            {/* Featured Tasks Section */}
            <section>
                <FeaturedTasks></FeaturedTasks>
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